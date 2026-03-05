package hype.flowapi.features.chat.service

import hype.flowapi.features.chat.dto.ChatCommand
import hype.flowapi.features.chat.entity.Chat
import hype.flowapi.features.chat.repository.ChatRepository
import org.springframework.data.domain.Page
import org.springframework.data.domain.PageRequest
import org.springframework.data.domain.Pageable
import org.springframework.data.domain.Sort
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.Instant

@Service
class ChatService(
    private val chatRepository: ChatRepository
) {

    private fun clampSize(size: Int) = size.coerceIn(1, 100);

    fun getMessages(roomId: String, pageable: Pageable): Page<Chat> {
        val page = PageRequest.of(
            pageable.pageNumber.coerceAtLeast(0),
            clampSize(pageable.pageSize),
            Sort.by(Sort.Direction.ASC, "sentAt")
        )

        return chatRepository.findByRoomId(roomId, page);
    }

    fun postMessage(userId: String, message: ChatCommand): Chat {
        val chat = Chat.from(userId, message, Instant.now());
        return chatRepository.save(chat);
    }
}