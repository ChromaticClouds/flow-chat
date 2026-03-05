package hype.flowapi.features.auth.store

import hype.flowapi.security.properties.JwtProperties
import org.springframework.data.redis.core.StringRedisTemplate
import org.springframework.stereotype.Component
import java.time.Duration

@Component
class RefreshTokenStore(
    private val redis: StringRedisTemplate,
    props: JwtProperties
) {

    private val ttl = props.refresh.expiration

    companion object {
        const val PREFIX: String = "rt:jti:"
    }

    fun save(jti: String, userId: String) {
        redis.opsForValue().set(PREFIX + jti, userId, ttl)
    }

    fun exists(jti: String): Boolean {
        return redis.hasKey(PREFIX + jti)
    }

    fun delete(jti: String) {
        redis.delete(PREFIX + jti)
    }
}