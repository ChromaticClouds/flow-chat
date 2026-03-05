package hype.flowapi.security.filter

import hype.flowapi.features.user.dto.UserPrincipal
import hype.flowapi.security.enum.TokenType
import hype.flowapi.security.provider.JwtProvider
import org.springframework.messaging.Message
import org.springframework.messaging.MessageChannel
import org.springframework.messaging.simp.stomp.StompCommand
import org.springframework.messaging.simp.stomp.StompHeaderAccessor
import org.springframework.messaging.support.ChannelInterceptor
import org.springframework.messaging.support.MessageHeaderAccessor
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.stereotype.Component

@Component
class JwtChannelInterceptor(
    private val jwtProvider: JwtProvider
): ChannelInterceptor {

    override fun preSend(
        message: Message<*>, channel: MessageChannel
    ): Message<*> {
        val accessor = MessageHeaderAccessor
            .getAccessor(message, StompHeaderAccessor::class.java)
            ?: return message

        if (accessor.command != StompCommand.CONNECT) return message

        val token = accessor.getFirstNativeHeader("Authorization")
            ?.removePrefix("Bearer ")
            ?.trim()
            ?: return message

        val userId = jwtProvider
            .takeIf { it.validate(token, TokenType.ACCESS) }
            ?.extractUserId(token, TokenType.ACCESS)
            ?: return message

        accessor.user = UserPrincipal(userId)

        return message
    }
}