package hype.flowapi.features.chat.dto

import hype.flowapi.features.user.enum.UserStatus

data class ChatUserSummary(
    val id: String,
    val username: String,
    val status: UserStatus,
)
