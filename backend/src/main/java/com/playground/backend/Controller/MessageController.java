package com.playground.backend.Controller;


import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MessageController {

    @Value("${app.version}")
    private String version;

    @GetMapping("/api/message")
    public MessageResponse getMessage() {
        return new MessageResponse(
                "Hello from Spring Boot!",
                version
        );
    }

    public record MessageResponse(
            String message,
            String version
    ) {}
}

