package hype.flowapi.features.user.service

import hype.flowapi.features.user.dto.UserSummary
import hype.flowapi.features.user.repository.UserRepository
import hype.flowapi.global.exception.ApiException
import hype.flowapi.global.response.ErrorCode
import org.springframework.stereotype.Service

@Service
class UserService(
    private val userRepository: UserRepository,
) {

    fun getUser(userId: String): UserSummary {
        val user = userRepository.findUserById(userId)
            ?: throw ApiException(ErrorCode.USER_NOT_FOUND)

        return UserSummary.from(user)
    }
}