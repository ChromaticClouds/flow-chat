package hype.flowapi.global.dto

data class ApiHealthResponse(
    val status: String,
    val version: String?,
    val timestamp: String,
    val message: String
)