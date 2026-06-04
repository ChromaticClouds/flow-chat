package hype.flowapi.features.chat.service

import hype.flowapi.features.chat.dto.ChatCommand
import hype.flowapi.features.chat.dto.ChatMessagePayload
import hype.flowapi.features.chat.entity.Chat
import hype.flowapi.features.chat.mapper.toPayload
import hype.flowapi.features.chat.repository.ChatRepository
import hype.flowapi.features.user.repository.UserRepository
import hype.flowapi.global.exception.ApiException
import hype.flowapi.global.response.ErrorCode
import org.springframework.data.domain.Page
import org.springframework.data.domain.PageRequest
import org.springframework.data.domain.Pageable
import org.springframework.data.domain.Sort
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.Instant

@Service
class ChatService(
    private val chatRepository: ChatRepository,
    private val userRepository: UserRepository
) {

    private fun clampSize(size: Int) = size.coerceIn(1, 20);

    fun getMessages(roomId: String, pageable: Pageable): Page<ChatMessagePayload> {
        val pageRequest = PageRequest.of(
            pageable.pageNumber.coerceAtLeast(0),
            clampSize(pageable.pageSize),
            Sort.by(Sort.Direction.DESC, "sentAt")
        )

        val page = chatRepository.findByRoomId(roomId, pageRequest);

        val userMap = userRepository.findAllById(
            page.content.map { it.userId }.distinct()
        ).associateBy { requireNotNull(it.id) }

        return page.map { chat ->
            val user = userMap[chat.userId]
                ?: throw ApiException(ErrorCode.USER_NOT_FOUND)

            chat.toPayload(user)
        }
    }

    fun postMessage(userId: String, message: ChatCommand): ChatMessagePayload {
        val chat = Chat.from(userId, message, Instant.now());

        val saved = chatRepository.save(chat);

        val user = userRepository.findUserById(userId)
            ?: throw ApiException(ErrorCode.USER_NOT_FOUND)

        return saved.toPayload(user)
    }
}