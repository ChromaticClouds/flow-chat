package hype.flowapi.features.user.controller

import hype.flowapi.features.user.dto.UserPrincipal
import hype.flowapi.features.user.dto.UserSummary
import hype.flowapi.features.user.service.UserService
import org.springframework.http.ResponseEntity
import org.springframework.security.core.annotation.AuthenticationPrincipal
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/user")
class UserController(
    private val userService: UserService
) {

    @GetMapping("/me")
    fun getUser(
        @AuthenticationPrincipal user: UserPrincipal
    ): ResponseEntity<UserSummary> {
        return ResponseEntity.ok(userService.getUser(user.userId))
    }
}