package hype.flowapi.global.exception

import hype.flowapi.global.dto.ErrorResponse
import hype.flowapi.global.dto.FieldValidationError
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.MethodArgumentNotValidException
import org.springframework.web.bind.annotation.ExceptionHandler
import org.springframework.web.bind.annotation.RestControllerAdvice

@RestControllerAdvice
class GlobalExceptionHandler {

    @ExceptionHandler(ApiException::class)
    fun handleApiException(e: ApiException): ResponseEntity<ErrorResponse> {
        val code = e.errorCode

        return ResponseEntity.status(code.status)
            .body(ErrorResponse(code = code.name, message = code.message))
    }

    @ExceptionHandler(MethodArgumentNotValidException::class)
    fun handleValidation(e: MethodArgumentNotValidException): ResponseEntity<ErrorResponse> {
        val fieldErrors = e.bindingResult.fieldErrors.map {
            FieldValidationError(
                field = it.field,
                message = it.defaultMessage ?: "invalid"
            )
        }

        return ResponseEntity.badRequest().body(
            ErrorResponse(
                code = "VALIDATION_ERROR",
                message = "요청 값이 올바르지 않습니다.",
                fieldErrors = fieldErrors
            )
        )
    }
}