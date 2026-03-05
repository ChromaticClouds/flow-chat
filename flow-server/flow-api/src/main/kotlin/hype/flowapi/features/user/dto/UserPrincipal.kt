package hype.flowapi.features.user.dto

import org.springframework.security.core.GrantedAuthority
import org.springframework.security.core.userdetails.UserDetails
import java.security.Principal

data class UserPrincipal(
    val userId: String,
    private val username: String? = null,
    private val authorities: Collection<GrantedAuthority> = emptyList()
): UserDetails, Principal {

    override fun getName(): String = userId
    override fun getAuthorities() = authorities
    override fun getPassword(): String? = null
    override fun getUsername(): String = username ?: userId

    override fun isAccountNonExpired() = true
    override fun isAccountNonLocked() = true
    override fun isCredentialsNonExpired() = true
    override fun isEnabled() = true
}
