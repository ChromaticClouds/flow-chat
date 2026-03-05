package hype.flowapi.features.chat.dto

data class ChatCommand(
    val content: String,
    val roomId: String
)