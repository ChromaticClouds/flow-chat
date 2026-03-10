package hype.flowapi.global.dto

import com.fasterxml.jackson.annotation.JsonProperty
import org.springframework.data.domain.Page

data class PageResponse<T>(
    val content: List<T>,
    val number: Int,
    val size: Int,
    val totalElements: Long,
    @JsonProperty("isLast") val isLast: Boolean,
    @JsonProperty("isFirst") val isFirst: Boolean
) {
    companion object {
        fun <T : Any> from(page: Page<T>): PageResponse<T> {
            return PageResponse(
                page.content,
                page.number,
                page.size,
                page.totalElements,
                page.isLast,
                page.isFirst
            );
        }
    }
}
