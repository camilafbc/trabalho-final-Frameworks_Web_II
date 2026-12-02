package com.example.demo.service;

import com.example.demo.config.JwtService;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final JwtService jwtService;
	private final AuthenticationManager authenticationManager;

	public AuthService(
			UserRepository userRepository,
			PasswordEncoder passwordEncoder,
			JwtService jwtService,
			AuthenticationManager authenticationManager) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
		this.jwtService = jwtService;
		this.authenticationManager = authenticationManager;
	}

	@Transactional
	public String register(User user) {
		if (user.getNome() == null || user.getNome().isBlank() || user.getNome().length() > 100) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nome inválido.");
		}

		String email = user.getEmail().trim().toLowerCase();
		if (userRepository.existsByEmailIgnoreCase(email)) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Este e-mail já está cadastrado.");
		}

		user.setNome(user.getNome().trim());
		user.setEmail(email);
		user.setPasswordHash(passwordEncoder.encode(user.getPasswordHash()));
		return createToken(userRepository.save(user));
	}

	@Transactional(readOnly = true)
	public String login(User credentials) {
		String email = credentials.getEmail().trim();
		try {
			authenticationManager.authenticate(
					UsernamePasswordAuthenticationToken.unauthenticated(
							email, credentials.getPasswordHash()));
		} catch (AuthenticationException exception) {
			throw new ResponseStatusException(
					HttpStatus.UNAUTHORIZED, "E-mail ou senha incorretos.", exception);
		}
		User user = userRepository.findByEmailIgnoreCase(email)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
		return createToken(user);
	}

	@Transactional(readOnly = true)
	public User getUser(Long userId) {
		return userRepository.findById(userId)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
	}

	private String createToken(User user) {
		return jwtService.generateToken(user);
	}
}
