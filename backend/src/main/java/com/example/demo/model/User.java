package com.example.demo.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonProperty.Access;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "app_users")
public class User {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@JsonProperty(access = Access.READ_ONLY)
	private Long id;

	@Size(max = 100)
	@Column(nullable = false)
	private String nome;

	@NotBlank
	@Email
	@Size(max = 254)
	@Column(nullable = false, unique = true, length = 254)
	private String email;

	@NotBlank
	@Size(max = 72)
	@Size(min = 8, groups = OnRegistration.class)
	@Column(name = "password_hash", nullable = false)
	private String passwordHash;

	public Long getId() {
		return id;
	}

	public String getNome() {
		return nome;
	}

	public void setNome(String nome) {
		this.nome = nome;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	@JsonProperty(value = "senha", access = Access.WRITE_ONLY)
	public String getPasswordHash() {
		return passwordHash;
	}

	@JsonProperty(value = "senha", access = Access.WRITE_ONLY)
	public void setPasswordHash(String passwordHash) {
		this.passwordHash = passwordHash;
	}
}
