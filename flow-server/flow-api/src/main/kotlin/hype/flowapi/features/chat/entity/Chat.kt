package hype.flowapi.features.chat.entity

import hype.flowapi.features.chat.dto.ChatCommand
import org.springframework.data.annotation.Id
import org.springframework.data.mongodb.core.index.Indexed
import org.springframework.data.mongodb.core.mapping.Document
import java.time.Instant

@Document("chat")
data class Chat(
    @Id
    val id: String? = null,

    val userId: String,

    @Indexed
    val roomId: String,

    val content: String,

    @Indexed
    val sentAt: Instant,
) {
    companion object {
        fun from(userId: String, command: ChatCommand, sentAt: Instant): Chat {
            require(command.roomId.isNotBlank()) {
                "roomId는 비어 있을 수 없습니다."
            }

            require(command.content.isNotBlank()) {
                "메세지 내용은 비어 있을 수 없습니다."
            }

            return Chat(
                userId = userId,
                roomId = command.roomId,
                content = command.content.trim(),
                sentAt = sentAt,
            )
        }
    }
}