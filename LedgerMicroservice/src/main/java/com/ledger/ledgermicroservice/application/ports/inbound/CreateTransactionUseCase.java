package com.ledger.ledgermicroservice.application.ports.inbound;

import com.ledger.ledgermicroservice.domain.model.dto.LedgerTransactionRecord;

public interface CreateTransactionUseCase {
	public void createTransactionUseCase(LedgerTransactionRecord rec) throws Exception;

}
