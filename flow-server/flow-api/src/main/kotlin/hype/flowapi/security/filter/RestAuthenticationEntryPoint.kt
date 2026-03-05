package hype.flowapi.security.filter

import hype.flowapi.global.dto.ErrorResponse
import jakarta.servlet.http.HttpServletRequest
import jakarta.servlet.http.HttpServletResponse
import org.springframework.http.MediaType
import org.springframework.security.core.AuthenticationException
import org.springframework.security.web.AuthenticationEntryPoint
import org.springframework.stereotype.Component
import tools.jackson.databind.ObjectMapper

@Component
class RestAuthenticationEntryPoint(
    private val objectMapper: ObjectMapper,
): AuthenticationEntryPoint {

    override fun commence(
        request: HttpServletRequest,
        response: HttpServletResponse,
        authException: AuthenticationException
    ) {
        val jwtError = request.getAttribute("JWT_ERROR") as String?

        val (code, message) = when (jwtError) {
            "EXPIRED" -> "TOKEN_EXPIRED" to "Access token expired"
            "INVALID" -> "TOKEN_INVALID" to "Access token invalid"
            else -> "UNAUTHORIZED" to "Authentication required"
        }

        response.status = HttpServletResponse.SC_UNAUTHORIZED
        response.contentType = MediaType.APPLICATION_JSON_VALUE
        objectMapper.writeValue(
            response.writer,
            ErrorResponse(code, message)
        )
    }
}