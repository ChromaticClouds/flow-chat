package hype.flowapi.features.auth.store

import hype.flowapi.security.properties.JwtProperties
import org.springframework.http.ResponseCookie
import org.springframework.stereotype.Component

@Component
class RefreshTokenCookieFactory(
    props: JwtProperties,
) {

    private val ttl = props.refresh.expiration

    companion object {
        const val COOKIE_NAME: String = "refresh_token"
    }

    fun create(token: String, secure: Boolean = true): ResponseCookie {
        return ResponseCookie
            .from(COOKIE_NAME, token)
            .httpOnly(true)
            .secure(secure)
            .sameSite("Lax")
            .path("/auth/refresh")
            .maxAge(ttl)
            .build();
    }

    fun delete(secure: Boolean = true): ResponseCookie {
        return ResponseCookie
            .from(COOKIE_NAME, "")
            .httpOnly(true)
            .secure(secure)
            .sameSite("Lax")
            .path("/auth/refresh")
            .maxAge(0)
            .build()
    }
}