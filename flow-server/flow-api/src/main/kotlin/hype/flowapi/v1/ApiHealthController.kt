package hype.flowapi.v1

import hype.flowapi.global.dto.ApiHealthResponse
import hype.flowapi.global.response.ApiResponse
import org.springframework.boot.info.BuildProperties

import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RestController
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter
import java.util.Properties

@RestController
class ApiHealthController(
    private val buildProperties: BuildProperties
) {

    companion object {
        private val FORMATTER =
            DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss.SSS")
    }

    @GetMapping("/api/v1")
    fun getApi(): ApiResponse<ApiHealthResponse> {
        return ApiResponse.success(
            ApiHealthResponse(
                status = "OK",
                version = buildProperties.version,
                timestamp = LocalDateTime.now().format(FORMATTER),
                message = "Server connected successfully"
            )
        )
    }
}