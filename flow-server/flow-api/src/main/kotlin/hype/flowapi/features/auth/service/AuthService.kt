package hype.flowapi.features.auth.service

import hype.flowapi.features.auth.dto.IssueTokenResult
import hype.flowapi.features.auth.dto.LoginRequest
import hype.flowapi.features.auth.dto.RegisterRequest
import hype.flowapi.features.auth.store.RefreshTokenCookieFactory
import hype.flowapi.features.auth.store.RefreshTokenStore
import hype.flowapi.features.user.dto.UserSummary
import hype.flowapi.features.user.entity.User
import hype.flowapi.features.user.enum.UserStatus
import hype.flowapi.features.user.repository.UserRepository
import hype.flowapi.global.exception.ApiException
import hype.flowapi.global.response.ErrorCode
import hype.flowapi.security.enum.TokenType
import hype.flowapi.security.provider.JwtProvider
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service

@Service
class AuthService(
    private val userRepository: UserRepository,
    private val passwordEncoder: PasswordEncoder,
    private val jwtProvider: JwtProvider,
    private val refreshTokenStore: RefreshTokenStore,
) {
    private fun issueToken(user: User): IssueTokenResult {
        val accessToken = jwtProvider.createAccessToken(user.id!!, user.status)
        val refreshToken = jwtProvider.createRefreshToken(user.id)

        val jti = jwtProvider.extractJti(refreshToken, TokenType.REFRESH)
        refreshTokenStore.save(jti!!, user.id)

        return IssueTokenResult(accessToken, refreshToken, UserSummary.from(user))
    }

    fun login(request: LoginRequest): IssueTokenResult {
        val user: User =
            userRepository.findUserByEmail(request.email)
                ?: throw ApiException(ErrorCode.USER_NOT_FOUND)

        if (!passwordEncoder.matches(request.password, user.password))
            throw ApiException(ErrorCode.USER_NOT_FOUND)

        return issueToken(user)
    }

    fun register(request: RegisterRequest): IssueTokenResult {
        if (userRepository.existsByUsername(request.username))
            throw ApiException(ErrorCode.USERNAME_ALREADY_EXISTS)

        if (userRepository.existsByEmail(request.email))
            throw ApiException(ErrorCode.EMAIL_ALREADY_EXISTS)

        val hashedPassword = passwordEncoder.encode(request.password)

        val user = User(
            email = request.email,
            username = request.username,
            password = hashedPassword!!
        )

        return issueToken(userRepository.save(user))
    }

    fun refresh(refreshToken: String): IssueTokenResult {
        val isValid = jwtProvider.validate(refreshToken, TokenType.REFRESH)
        if (!isValid) throw ApiException(ErrorCode.UNAUTHORIZED)

        val userId: String = jwtProvider.extractUserId(refreshToken, TokenType.REFRESH)
            ?: throw ApiException(ErrorCode.USER_NOT_FOUND)

        val oldJti = jwtProvider.extractJti(refreshToken, TokenType.REFRESH)
            ?: throw ApiException(ErrorCode.UNAUTHORIZED)

        val isExist = refreshTokenStore.exists(oldJti)
        if (!isExist) throw ApiException(ErrorCode.USER_NOT_FOUND)

        refreshTokenStore.delete(oldJti)

        val user: User = userRepository.findUserById(userId)
            ?: throw ApiException(ErrorCode.USER_NOT_FOUND)

        if (user.status != UserStatus.ACTIVE)
            throw ApiException(ErrorCode.FORBIDDEN)

        return issueToken(user)
    }
}