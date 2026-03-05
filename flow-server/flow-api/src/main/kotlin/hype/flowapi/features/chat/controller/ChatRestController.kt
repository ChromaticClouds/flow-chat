package hype.flowapi.features.chat.controller

import hype.flowapi.features.chat.entity.Chat
import hype.flowapi.features.chat.service.ChatService
import hype.flowapi.global.dto.PageResponse
import org.springframework.data.domain.Page
import org.springframework.data.domain.PageRequest
import org.springframework.data.domain.Pageable
import org.springframework.data.domain.Sort
import org.springframework.data.web.PageableDefault
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/chat")
class ChatRestController(
    private val chatService: ChatService
) {

    @GetMapping("/rooms/{roomId}/messages")
    fun getMessages(
        @PathVariable roomId: String,
        @PageableDefault(size = 100, sort = ["sentAt"], direction = Sort.Direction.ASC)
        pageable: Pageable
    ): ResponseEntity<PageResponse<Chat>> {
        return ResponseEntity.ok(
            PageResponse.from(chatService.getMessages(roomId, pageable))
        )
    }
}