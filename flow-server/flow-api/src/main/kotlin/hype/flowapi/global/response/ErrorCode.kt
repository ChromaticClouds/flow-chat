package hype.flowapi.global.response

import org.springframework.http.HttpStatus

enum class ErrorCode(
    val status: Int,
    val message: String
) {
    USER_NOT_FOUND(404, "사용자를 찾을 수 없습니다."),
    USERNAME_ALREADY_EXISTS(409, message = "중복되는 사용자명입니다."),
    EMAIL_ALREADY_EXISTS(409, message = "중복되는 이메일입니다."),
    INVALID_PASSWORD(400, "비밀번호가 올바르지 않습니다."),
    UNAUTHORIZED(401, "인증이 필요합니다."),
    FORBIDDEN(403, "접근 권한이 없습니다."),
    INTERNAL_ERROR(500, "서버 오류가 발생했습니다."),
}