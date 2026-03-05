package hype.flowapi.features.auth.dto

interface AuthRequest {
    val email: String
    val password: String
}