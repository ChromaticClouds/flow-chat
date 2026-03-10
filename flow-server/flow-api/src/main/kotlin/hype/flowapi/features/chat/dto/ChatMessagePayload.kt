package hype.flowapi.features.chat.dto

import java.time.Instant

data class ChatMessagePayload(
    val id: String,
    val roomId: String,
    val content: String,
    val sentAt: Instant,
    val user: ChatUserSummary
)
