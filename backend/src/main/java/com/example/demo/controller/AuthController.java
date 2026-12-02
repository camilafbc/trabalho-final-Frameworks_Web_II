package com.example.demo.controller;

import com.example.demo.model.OnRegistration;
import com.example.demo.model.User;
import com.example.demo.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Autenticação")
public class AuthController {

	private final AuthService authService;

	public AuthController(AuthService authService) {
		this.authService = authService;
	}

	@PostMapping("/register")
	@ResponseStatus(HttpStatus.CREATED)
	@Operation(summary = "Registrar usuário e receber um token JWT")
	public String register(@Validated(OnRegistration.class) @RequestBody User user) {
		return authService.register(user);
	}

	@PostMapping("/login")
	@Operation(summary = "Autenticar usuário e receber um token JWT")
	public String login(@Valid @RequestBody User credentials) {
		return authService.login(credentials);
	}

	@GetMapping("/me")
	@Operation(summary = "Consultar o usuário autenticado")
	public User getCurrentUser(@AuthenticationPrincipal Long userId) {
		return authService.getUser(userId);
	}
}
