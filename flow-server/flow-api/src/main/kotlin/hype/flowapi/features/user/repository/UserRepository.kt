package hype.flowapi.features.user.repository

import hype.flowapi.features.user.entity.User
import org.springframework.data.mongodb.repository.MongoRepository

interface UserRepository: MongoRepository<User, String> {
    fun findUserById(id: String): User?

    fun findUserByEmail(email: String): User?

    fun existsByUsername(username: String): Boolean

    fun existsByEmail(email: String): Boolean
}