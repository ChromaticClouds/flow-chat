package hype.flowapi.features.chat.controller

import hype.flowapi.features.chat.dto.ChatCommand
import hype.flowapi.features.chat.service.ChatService
import hype.flowapi.features.user.dto.UserPrincipal
import org.springframework.messaging.handler.annotation.MessageMapping
import org.springframework.messaging.simp.SimpMessagingTemplate
import org.springframework.security.core.annotation.AuthenticationPrincipal
import org.springframework.stereotype.Controller
import java.security.Principal

fun Principal.userId(): String =
    (this as? UserPrincipal)?.userId
        ?: throw IllegalStateException("Unauthenticated socket principal")

@Controller
class ChatSocketController(
    private val template: SimpMessagingTemplate,
    private val chatService: ChatService,
) {

    @MessageMapping("/chat.send")
    fun sendMessage(
        message: ChatCommand,
        principal: Principal
    ) {
        val userId = principal.userId()

        template.convertAndSend(
            "/topic/chat.message.${message.roomId}",
            chatService.postMessage(userId, message)
        )
    }
}