package hype.flowapi.security.config

import hype.flowapi.security.properties.JwtProperties
import io.jsonwebtoken.security.Keys
import org.springframework.boot.context.properties.EnableConfigurationProperties
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import java.nio.charset.StandardCharsets
import javax.crypto.SecretKey

@Configuration
@EnableConfigurationProperties(JwtProperties::class)
class JwtConfig(
    private val props: JwtProperties
) {

    @Bean
    fun accessKey(): SecretKey =
        Keys.hmacShaKeyFor(props.access.secret.toByteArray(StandardCharsets.UTF_8))

    @Bean
    fun refreshKey(): SecretKey =
        Keys.hmacShaKeyFor(props.access.secret.toByteArray(StandardCharsets.UTF_8))
}