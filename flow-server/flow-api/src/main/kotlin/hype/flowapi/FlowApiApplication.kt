package hype.flowapi

import org.springframework.boot.autoconfigure.SpringBootApplication
import org.springframework.boot.runApplication

@SpringBootApplication
class FlowApiApplication

fun main(args: Array<String>) {
    runApplication<FlowApiApplication>(*args)
}
