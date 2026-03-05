package hype.flowapi.features.user.dto

import hype.flowapi.features.user.entity.User
import hype.flowapi.features.user.enum.UserStatus

data class UserSummary(
    val id: String,
    val username: String,
    val email: String,
    val status: UserStatus
) {

    companion object {
        fun from(user: User): UserSummary {
            return UserSummary(
                user.id!!, user.username, user.email, user.status
            )
        }
    }
}
