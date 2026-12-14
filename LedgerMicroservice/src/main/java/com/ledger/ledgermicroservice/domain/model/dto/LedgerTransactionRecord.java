package com.ledger.ledgermicroservice.domain.model.dto;

import java.util.List;

public record LedgerTransactionRecord(List<LedgerTransactionEntryRecord> entries, String desc) {
}
