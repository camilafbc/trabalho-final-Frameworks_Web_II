package com.example.demo.service;

import com.example.demo.model.OrdemServico;
import com.example.demo.model.Prioridade;
import com.example.demo.model.StatusOrdem;
import com.example.demo.model.User;
import com.example.demo.repository.OrdemServicoRepository;
import com.example.demo.repository.UserRepository;
import java.time.LocalDate;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class OrdemServicoService {

	private final OrdemServicoRepository ordemRepository;
	private final UserRepository userRepository;

	public OrdemServicoService(
			OrdemServicoRepository ordemRepository,
			UserRepository userRepository) {
		this.ordemRepository = ordemRepository;
		this.userRepository = userRepository;
	}

	@Transactional
	public OrdemServico create(OrdemServico request, Long userId) {
		User usuario = userRepository.findById(userId)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
		OrdemServico ordem = new OrdemServico(
				request.getTitulo().trim(),
				request.getDescricao().trim(),
				request.getClienteOuSolicitante().trim(),
				request.getStatus() == null ? StatusOrdem.ABERTA : request.getStatus(),
				request.getPrioridade() == null ? Prioridade.MEDIA : request.getPrioridade(),
				LocalDate.now(),
				usuario);
		return ordemRepository.save(ordem);
	}

	@Transactional(readOnly = true)
	public List<OrdemServico> findAll(StatusOrdem status, String titulo) {
		boolean hasTitle = titulo != null && !titulo.isBlank();
		List<OrdemServico> ordens;
		if (status != null && hasTitle) {
			ordens = ordemRepository.findAllByStatusAndTituloContainingIgnoreCaseOrderByDataAberturaDesc(
					status, titulo.trim());
		} else if (status != null) {
			ordens = ordemRepository.findAllByStatusOrderByDataAberturaDesc(status);
		} else if (hasTitle) {
			ordens = ordemRepository.findAllByTituloContainingIgnoreCaseOrderByDataAberturaDesc(
					titulo.trim());
		} else {
			ordens = ordemRepository.findAllByOrderByDataAberturaDesc();
		}
		return ordens;
	}

	@Transactional(readOnly = true)
	public OrdemServico findById(Long id) {
		return getOrdem(id);
	}

	@Transactional
	public OrdemServico update(Long id, OrdemServico request) {
		OrdemServico ordem = getOrdem(id);
		ordem.setTitulo(request.getTitulo().trim());
		ordem.setDescricao(request.getDescricao().trim());
		ordem.setClienteOuSolicitante(request.getClienteOuSolicitante().trim());
		if (request.getStatus() != null) {
			ordem.setStatus(request.getStatus());
		}
		if (request.getPrioridade() != null) {
			ordem.setPrioridade(request.getPrioridade());
		}
		return ordemRepository.save(ordem);
	}

	@Transactional
	public OrdemServico updateStatus(Long id, StatusOrdem status) {
		if (status == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Status obrigatório.");
		}
		OrdemServico ordem = getOrdem(id);
		ordem.setStatus(status);
		return ordemRepository.save(ordem);
	}

	@Transactional
	public void delete(Long id) {
		OrdemServico ordem = getOrdem(id);
		ordemRepository.delete(ordem);
	}

	private OrdemServico getOrdem(Long id) {
		return ordemRepository.findById(id)
				.orElseThrow(() -> new ResponseStatusException(
						HttpStatus.NOT_FOUND, "Ordem de serviço não encontrada."));
	}
}
