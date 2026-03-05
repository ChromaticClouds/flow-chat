package hype.flowapi.features.chat.repository

import hype.flowapi.features.chat.entity.Chat
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.data.mongodb.repository.MongoRepository

interface ChatRepository: MongoRepository<Chat, String> {
    fun findByRoomId(roomId: String, pageable: Pageable): Page<Chat>
}