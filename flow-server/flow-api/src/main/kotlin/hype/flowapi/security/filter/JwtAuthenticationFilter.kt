package hype.flowapi.security.filter

import hype.flowapi.features.user.dto.UserPrincipal
import hype.flowapi.security.enum.JwtValidationResult
import hype.flowapi.security.enum.TokenType
import hype.flowapi.security.provider.JwtProvider
import jakarta.servlet.FilterChain
import jakarta.servlet.http.HttpServletRequest
import jakarta.servlet.http.HttpServletResponse
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.stereotype.Component
import org.springframework.web.filter.OncePerRequestFilter

@Component
class JwtAuthenticationFilter(
    private val jwtProvider: JwtProvider,
): OncePerRequestFilter() {

    override fun doFilterInternal(
        request: HttpServletRequest,
        response: HttpServletResponse,
        filterChain: FilterChain
    ) {
        val token = resolveBearer(request)

        if (token != null) {
            when (jwtProvider.validateResult(token, TokenType.ACCESS)) {
                JwtValidationResult.VALID -> {
                    val userId = jwtProvider.extractUserId(token, TokenType.ACCESS)
                    if (userId != null && SecurityContextHolder.getContext().authentication == null) {
                        val principal = UserPrincipal(userId)
                        val auth = UsernamePasswordAuthenticationToken(
                            principal, null, principal.authorities
                        )
                        SecurityContextHolder.getContext().authentication = auth
                    }
                }

                JwtValidationResult.EXPIRED -> {
                    request.setAttribute("JWT_ERROR", "EXPIRED")
                }

                JwtValidationResult.INVALID -> {
                    request.setAttribute("JWT_ERROR", "INVALID")
                }
            }
        }

        filterChain.doFilter(request, response)
    }

    private fun resolveBearer(request: HttpServletRequest): String? {
        val header = request.getHeader("Authorization") ?: return null
        if (!header.startsWith("Bearer ")) return null
        return header.removePrefix("Bearer ").trim().takeIf { it.isNotEmpty() }
    }
}