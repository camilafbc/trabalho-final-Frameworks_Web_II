package com.example.demo;

import static org.junit.jupiter.api.Assertions.assertTrue;

import com.example.demo.model.OnRegistration;
import com.example.demo.model.User;
import jakarta.validation.Validator;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

@SpringBootTest
@ActiveProfiles("test")
class DemoApplicationTests {

	@Autowired
	private Validator validator;

	private User credentials;

	@BeforeEach
	void setUp() {
		credentials = new User();
		credentials.setNome("Test User");
		credentials.setEmail("test@example.com");
		credentials.setPasswordHash("123456");
	}

	@Test
	void contextLoads() {
	}

	@Test
	void loginValidationAllowsPasswordShorterThanRegistrationMinimum() {
		assertTrue(validator.validate(credentials).isEmpty());
	}

	@Test
	void registrationValidationRequiresAtLeastEightCharacters() {
		assertTrue(validator.validate(credentials, OnRegistration.class).stream()
				.anyMatch(violation -> "passwordHash".equals(violation.getPropertyPath().toString())));
	}

	@Test
	void registrationValidationAcceptsEightCharacters() {
		credentials.setPasswordHash("12345678");
		assertTrue(validator.validate(credentials, OnRegistration.class).isEmpty());
	}
}
