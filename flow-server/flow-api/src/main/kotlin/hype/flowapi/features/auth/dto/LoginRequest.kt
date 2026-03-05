package hype.flowapi.features.auth.dto

data class LoginRequest (
    override val email: String,
    override val password: String
): AuthRequest