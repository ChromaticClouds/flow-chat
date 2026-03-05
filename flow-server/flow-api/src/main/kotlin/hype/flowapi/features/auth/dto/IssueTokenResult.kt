package hype.flowapi.features.auth.dto

import hype.flowapi.features.user.dto.UserSummary

data class IssueTokenResult(
    val accessToken: String,
    val refreshToken: String,
    val user: UserSummary
)
