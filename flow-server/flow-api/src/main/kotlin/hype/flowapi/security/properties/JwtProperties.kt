package hype.flowapi.security.properties

import org.springframework.boot.context.properties.ConfigurationProperties
import java.time.Duration

@ConfigurationProperties(prefix = "jwt")
data class JwtProperties(
    val access: Token,
    val refresh: Token,
) {
    data class Token(
        val secret: String,
        val expiration: Duration
    )
}