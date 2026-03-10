package hype.flowapi.features.chat.mapper

import hype.flowapi.features.chat.dto.ChatMessagePayload
import hype.flowapi.features.chat.dto.ChatUserSummary
import hype.flowapi.features.chat.entity.Chat
import hype.flowapi.features.user.entity.User

fun Chat.toPayload(user: User): ChatMessagePayload {
    return ChatMessagePayload(
        id = requireNotNull(id),
        roomId = roomId,
        content = content,
        sentAt = sentAt,
        user = ChatUserSummary(
            id = requireNotNull(user.id),
            username = user.username,
            status = user.status
        )
    )
}