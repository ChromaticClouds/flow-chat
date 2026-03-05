package hype.flowapi.security.provider

import hype.flowapi.features.user.enum.UserStatus
import hype.flowapi.security.enum.JwtValidationResult
import hype.flowapi.security.enum.TokenType
import hype.flowapi.security.properties.JwtProperties
import io.jsonwebtoken.Claims
import io.jsonwebtoken.ExpiredJwtException
import io.jsonwebtoken.Jws
import io.jsonwebtoken.JwtException
import io.jsonwebtoken.Jwts
import org.springframework.stereotype.Component
import java.time.Instant
import java.util.Date
import java.util.UUID
import javax.crypto.SecretKey

@Component
class JwtProvider(
    private val accessKey: SecretKey,
    private val refreshKey: SecretKey,
    private val props: JwtProperties,
) {
    fun createAccessToken(userId: String, status: UserStatus): String {
        val now = Instant.now()

        return Jwts.builder()
            .subject(userId)
            .id(UUID.randomUUID().toString())
            .issuedAt(Date.from(now))
            .expiration(Date.from(now + props.access.expiration))
            .claim("status", status.name)
            .signWith(accessKey)
            .compact()
    }

    fun createRefreshToken(userId: String): String {
        val now = Instant.now()

        return Jwts.builder()
            .subject(userId)
            .id(UUID.randomUUID().toString())
            .issuedAt(Date.from(now))
            .expiration(Date.from(now + props.refresh.expiration))
            .signWith(refreshKey)
            .compact()
    }

    fun validate(token: String, type: TokenType): Boolean {
        try {
            parseClaims(token, type);
            return true
        } catch (e: Exception) {
            return false
        }
    }

    fun extractJti(token: String, type: TokenType): String? {
        return parseClaims(token, type).id
    }

    fun extractUserId(token: String, type: TokenType): String? {
        return parseClaims(token, type).subject
    }

    fun parseClaims(token: String, type: TokenType): Claims {
        val key = when (type) {
            TokenType.ACCESS -> accessKey
            TokenType.REFRESH -> refreshKey
        }

        return Jwts.parser()
            .verifyWith(key)
            .build()
            .parseSignedClaims(token)
            .payload
    }

    fun validateResult(token: String,  type: TokenType): JwtValidationResult {
        try {
            parseClaims(token, type)
            return JwtValidationResult.VALID
        } catch (e: ExpiredJwtException) {
            return JwtValidationResult.EXPIRED
        } catch (e: JwtException) {
            return JwtValidationResult.INVALID
        } catch (e: IllegalArgumentException) {
            return JwtValidationResult.INVALID
        }
    }
}