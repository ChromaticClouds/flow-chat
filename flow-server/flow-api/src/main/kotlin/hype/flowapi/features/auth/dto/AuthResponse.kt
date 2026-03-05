package hype.flowapi.features.auth.dto

import hype.flowapi.features.user.dto.UserSummary

data class AuthResponse(
    val message: String,
    val accessToken: String,
    val user: UserSummary
)
