package hype.flowapi.features.auth.controller

import hype.flowapi.features.auth.dto.AccessToken
import hype.flowapi.features.auth.dto.AuthResponse
import hype.flowapi.features.auth.dto.IssueTokenResult
import hype.flowapi.features.auth.dto.LoginRequest
import hype.flowapi.features.auth.dto.RegisterRequest
import hype.flowapi.features.auth.service.AuthService
import hype.flowapi.features.auth.store.RefreshTokenCookieFactory
import hype.flowapi.global.exception.ApiException
import hype.flowapi.global.response.ErrorCode
import jakarta.validation.Valid
import org.springframework.http.HttpHeaders
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.CookieValue
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/auth")
class AuthController(
    private val authService: AuthService,
    private val refreshTokenCookieFactory: RefreshTokenCookieFactory
) {
    @PostMapping("/login")
    fun login(
        @Valid @RequestBody request: LoginRequest
    ): ResponseEntity<AuthResponse> {
        val result: IssueTokenResult = authService.login(request);
        val cookie = refreshTokenCookieFactory.create(result.refreshToken)

        return ResponseEntity.ok()
            .header(HttpHeaders.SET_COOKIE, cookie.toString())
            .body(
                AuthResponse(
                    "안녕하세요 ${result.user.username}님",
                    result.accessToken,
                    result.user
                )
            )
    }

    @PostMapping("/register")
    fun register(
        @Valid @RequestBody request: RegisterRequest
    ): ResponseEntity<AuthResponse> {
        val result: IssueTokenResult = authService.register(request);
        val cookie = refreshTokenCookieFactory.create(result.refreshToken)

        return ResponseEntity.ok()
            .header(HttpHeaders.SET_COOKIE, cookie.toString())
            .body(
                AuthResponse(
                    "안녕하세요 ${result.user.username}님",
                    result.accessToken,
                    result.user
                )
            )
    }

    @GetMapping("/refresh")
    fun refresh(
        @CookieValue(value = "refresh_token", required = false) refreshToken: String?
    ): ResponseEntity<AccessToken> {
        if (refreshToken == null) throw ApiException(ErrorCode.UNAUTHORIZED)

        val result: IssueTokenResult = authService.refresh(refreshToken)
        val cookie = refreshTokenCookieFactory.create(result.refreshToken)

        return ResponseEntity.ok()
            .header(HttpHeaders.SET_COOKIE, cookie.toString())
            .body(AccessToken(result.accessToken))
    }
}