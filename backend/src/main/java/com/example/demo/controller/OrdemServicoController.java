package com.example.demo.controller;

import com.example.demo.model.OrdemServico;
import com.example.demo.model.StatusOrdem;
import com.example.demo.service.OrdemServicoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/ordens")
@Tag(name = "Ordens de serviço")
@SecurityRequirement(name = "bearerAuth")
public class OrdemServicoController {

	private final OrdemServicoService ordemService;

	public OrdemServicoController(OrdemServicoService ordemService) {
		this.ordemService = ordemService;
	}

	@GetMapping
	@Operation(summary = "Listar e filtrar ordens por status e título")
	public List<OrdemServico> findAll(
			@RequestParam(required = false) StatusOrdem status,
			@RequestParam(required = false) String titulo) {
		return ordemService.findAll(status, titulo);
	}

	@GetMapping("/{id}")
	@Operation(summary = "Consultar uma ordem de serviço")
	public OrdemServico findById(@PathVariable Long id) {
		return ordemService.findById(id);
	}

	@PostMapping
	@Operation(summary = "Abrir uma ordem de serviço")
	public ResponseEntity<OrdemServico> create(
			@Valid @RequestBody OrdemServico request,
			@AuthenticationPrincipal Long userId) {
		OrdemServico ordem = ordemService.create(request, userId);
		return ResponseEntity.created(URI.create("/api/ordens/" + ordem.getId())).body(ordem);
	}

	@PutMapping("/{id}")
	@Operation(summary = "Atualizar os dados de uma ordem de serviço")
	public OrdemServico update(
			@PathVariable Long id,
			@Valid @RequestBody OrdemServico request) {
		return ordemService.update(id, request);
	}

	@PatchMapping("/{id}/status")
	@Operation(summary = "Alterar somente o status de uma ordem")
	public OrdemServico updateStatus(
			@PathVariable Long id,
			@RequestBody OrdemServico request) {
		return ordemService.updateStatus(id, request.getStatus());
	}

	@DeleteMapping("/{id}")
	@Operation(summary = "Excluir uma ordem de serviço")
	public ResponseEntity<Void> delete(@PathVariable Long id) {
		ordemService.delete(id);
		return ResponseEntity.noContent().build();
	}
}
