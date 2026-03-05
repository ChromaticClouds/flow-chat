package hype.flowapi.global.dto

import org.springframework.validation.FieldError

data class ErrorResponse(
    val code: String,
    val message: String,
    val fieldErrors: List<FieldValidationError>? = null
)
