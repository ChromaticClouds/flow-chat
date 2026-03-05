package hype.flowapi.features.user.entity

import hype.flowapi.features.user.enum.UserStatus
import org.springframework.data.annotation.Id
import org.springframework.data.mongodb.core.index.Indexed
import java.time.Instant

data class User(
    @Id
    val id: String? = null,

    @Indexed(unique = true)
    val email: String,

    val username: String,

    val password: String,

    val createdAt: Instant = Instant.now(),

    val status: UserStatus = UserStatus.ACTIVE
)