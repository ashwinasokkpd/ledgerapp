package com.ledger.ledgermicroservice.domain.model.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

import com.ledger.ledgermicroservice.domain.model.LedgerDirection;

public record LedgerTransactionEntryWithTransactionDescriptionRecord(UUID id, LedgerDirection direction,
		BigDecimal amount, String desc, LocalDateTime createdAt, UUID transactionId) {

}
