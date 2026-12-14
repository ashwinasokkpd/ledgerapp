package com.ledger.ledgermicroservice.application.ports.inbound;

import java.util.List;

import com.ledger.ledgermicroservice.domain.model.dto.LedgerTransactionEntryWithTransactionDescriptionRecord;

public interface GetAllLedgerTransactionEntriesForAccountUsingOwnerId {
	List<LedgerTransactionEntryWithTransactionDescriptionRecord> getAllLedgerTransactionEntriesForAccountUsingOwnerId(
			int pgno, int limit) throws Exception;
}
