package com.ledger.ledgermicroservice.application.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import com.ledger.ledgermicroservice.application.ports.inbound.FindAccountByOwnerIdUseCase;
import com.ledger.ledgermicroservice.application.ports.inbound.GetAllLedgerTransactionEntriesForAccountFromTo;
import com.ledger.ledgermicroservice.application.ports.inbound.GetAllLedgerTransactionEntriesForAccountUsingOwnerId;
import com.ledger.ledgermicroservice.application.ports.outbound.LedgerTransactionEntryPersistancePort;
import com.ledger.ledgermicroservice.application.ports.outbound.UserIdPort;
import com.ledger.ledgermicroservice.domain.model.Account;
import com.ledger.ledgermicroservice.domain.model.LedgerTransactionEntry;
import com.ledger.ledgermicroservice.domain.model.dto.LedgerTransactionEntryWithTransactionDescriptionRecord;

import lombok.AllArgsConstructor;

@AllArgsConstructor
public class LedgerTransactionEntryDomainService implements GetAllLedgerTransactionEntriesForAccountFromTo,
		GetAllLedgerTransactionEntriesForAccountUsingOwnerId {
	private final LedgerTransactionEntryPersistancePort transactionEntryPersistancePort;
	private final FindAccountByOwnerIdUseCase findAccountByOwnerIdUseCase;
	private final UserIdPort userIdPort;

	@Override
	public List<LedgerTransactionEntry> getAllTransactionEntriesForAccountFromTo(UUID accountId, LocalDateTime from,
			LocalDateTime to) throws Exception {
		return transactionEntryPersistancePort.getTransactionEntriesForAccountFromTo(accountId, from, to);
	}

	@Override
	public List<LedgerTransactionEntryWithTransactionDescriptionRecord> getAllLedgerTransactionEntriesForAccountUsingOwnerId(
			int pgno, int limit) throws Exception {
		Long userId = userIdPort.userId();
		Account account = findAccountByOwnerIdUseCase.findAccountByOwnerIdUseCase(userId);
		return transactionEntryPersistancePort.getLedgerTransactionEntriesWithTransactionDescription(account.getId(),
				pgno, limit);

	}

}
