package hype.flowapi.features.auth.dto

import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Pattern
import jakarta.validation.constraints.Size

data class RegisterRequest(
    @field:Email(message = "이메일 형식이 올바르지 않습니다.")
    @field:NotBlank(message = "이메일은 필수입니다.")
    override val email: String,

    @field:NotBlank(message = "사용자명은 필수입니다.")
    @field:Size(min = 2, max = 16, message = "사용자명은 2 - 16자여야 합니다.")
    val username: String,

    @field:NotBlank(message = "비밀번호는 필수입니다.")
    @field:Size(min = 8, max = 32, message = "비밀번호는 8 - 32자여야 합니다.")
    @field:Pattern(
        regexp = "^(?=.*[A-Za-z])(?=.*\\d)(?=.*[!@#$%^&*()_\\-+=\\[\\]{};:'\",.<>/?\\\\|`~]).{8,32}$",
        message = "비밀번호는 숫자와 특수문자, 영어를 각각 1개 이상 포함해야 합니다."
    )
    override val password: String,
) : AuthRequest