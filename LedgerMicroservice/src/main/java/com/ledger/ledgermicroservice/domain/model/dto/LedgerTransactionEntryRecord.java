package com.ledger.ledgermicroservice.domain.model.dto;

import java.math.BigDecimal;
import java.util.UUID;

import com.ledger.ledgermicroservice.domain.model.LedgerDirection;

public record LedgerTransactionEntryRecord(UUID accountId, LedgerDirection direction, BigDecimal amount) {
}