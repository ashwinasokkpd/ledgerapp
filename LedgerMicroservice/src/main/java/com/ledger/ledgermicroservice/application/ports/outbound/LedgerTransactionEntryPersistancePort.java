package com.ledger.ledgermicroservice.application.ports.outbound;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import com.ledger.ledgermicroservice.domain.model.LedgerTransactionEntry;
import com.ledger.ledgermicroservice.domain.model.dto.AccountDeltaRecord;
import com.ledger.ledgermicroservice.domain.model.dto.LedgerTransactionEntryWithTransactionDescriptionRecord;

public interface LedgerTransactionEntryPersistancePort {
	public List<LedgerTransactionEntry> getTransactionEntriesForAccountFromTo(UUID uuid, LocalDateTime from,
			LocalDateTime to) throws Exception;

	public List<AccountDeltaRecord> getAccountDeltaFor(List<LocalDateTime> createdAts, List<UUID> accountIds);

	public List<LedgerTransactionEntryWithTransactionDescriptionRecord> getLedgerTransactionEntriesWithTransactionDescription(
			UUID accountId, int pgno, int limit);

}
