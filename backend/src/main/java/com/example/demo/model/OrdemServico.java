package com.example.demo.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonProperty.Access;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

@Entity
@Table(name = "ordens_servico")
public class OrdemServico {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@JsonProperty(access = Access.READ_ONLY)
	private Long id;

	@NotBlank
	@Size(max = 120)
	@Column(nullable = false, length = 120)
	private String titulo;

	@NotBlank
	@Size(max = 2000)
	@Column(nullable = false, length = 2000)
	private String descricao;

	@NotBlank
	@Size(max = 160)
	@Column(nullable = false, length = 160)
	private String clienteOuSolicitante;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false, length = 20)
	private StatusOrdem status;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false, length = 10)
	private Prioridade prioridade;

	@JsonProperty(access = Access.READ_ONLY)
	@Column(nullable = false)
	private LocalDate dataAbertura;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "usuario_id", nullable = false)
	private User usuario;

	protected OrdemServico() {
	}

	public OrdemServico(String titulo, String descricao, String clienteOuSolicitante,
			StatusOrdem status, Prioridade prioridade, LocalDate dataAbertura, User usuario) {
		this.titulo = titulo;
		this.descricao = descricao;
		this.clienteOuSolicitante = clienteOuSolicitante;
		this.status = status;
		this.prioridade = prioridade;
		this.dataAbertura = dataAbertura;
		this.usuario = usuario;
	}

	public Long getId() {
		return id;
	}

	public String getTitulo() {
		return titulo;
	}

	public void setTitulo(String titulo) {
		this.titulo = titulo;
	}

	public String getDescricao() {
		return descricao;
	}

	public void setDescricao(String descricao) {
		this.descricao = descricao;
	}

	public String getClienteOuSolicitante() {
		return clienteOuSolicitante;
	}

	public void setClienteOuSolicitante(String clienteOuSolicitante) {
		this.clienteOuSolicitante = clienteOuSolicitante;
	}

	public StatusOrdem getStatus() {
		return status;
	}

	public void setStatus(StatusOrdem status) {
		this.status = status;
	}

	public Prioridade getPrioridade() {
		return prioridade;
	}

	public void setPrioridade(Prioridade prioridade) {
		this.prioridade = prioridade;
	}

	public LocalDate getDataAbertura() {
		return dataAbertura;
	}

	@JsonIgnore
	public User getUsuario() {
		return usuario;
	}
}
