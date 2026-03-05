package hype.flowapi.global.response

data class ApiResponse<T>(
    val success: Boolean,
    val data: T? = null,
    val message: String? = null,
    val code: ErrorCode? = null
) {
    companion object {
        fun success(message: String): ApiResponse<Void> =
            ApiResponse(success = true, message = message)

        fun <T> success(data: T): ApiResponse<T> =
            ApiResponse(success = true, data = data)

        fun <T> fail(errorCode: ErrorCode): ApiResponse<T> =
            ApiResponse(
                success = false,
                message = errorCode.message,
                code = errorCode
            )
    }
}