package com.example.demo.repository;

import com.example.demo.model.OrdemServico;
import com.example.demo.model.StatusOrdem;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrdemServicoRepository extends JpaRepository<OrdemServico, Long> {
	List<OrdemServico> findAllByOrderByDataAberturaDesc();

	List<OrdemServico> findAllByStatusOrderByDataAberturaDesc(StatusOrdem status);

	List<OrdemServico> findAllByTituloContainingIgnoreCaseOrderByDataAberturaDesc(String titulo);

	List<OrdemServico> findAllByStatusAndTituloContainingIgnoreCaseOrderByDataAberturaDesc(
			StatusOrdem status, String titulo);
}
