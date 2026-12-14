import React, { useEffect, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
    ArrowDownLeft,
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    Copy,
    Check,
    RefreshCw,
} from "lucide-react";
import HttpClient from "../httpClient";
import CustomerHeader from "./CustomerHeader.jsx";

export default function LedgerEntriesPage() {
    const [entries, setEntries] = useState([]);
    const [pgno, setPgno] = useState(0);
    const [limit] = useState(10);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [copiedId, setCopiedId] = useState(null);

    const fetchEntries = async (page) => {
        setLoading(true);
        setError(null);
        try {
            const response = await HttpClient.get(
                `http://localhost:5173/api/ledger/account/self-ledger-entries/using-owner-id?pgno=${page}&limit=${limit}`
            );

            // Axios puts parsed JSON in `response.data`; some custom wrappers return the array directly
            const data = response?.data ?? response;
            setEntries(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                (err instanceof Error ? err.message : "An unknown error occurred")
            );
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchEntries(pgno);
    }, [pgno]);

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        setCopiedId(text);
        setTimeout(() => setCopiedId(null), 1500);
    };

    const formatDate = (isoString) => {
        return new Intl.DateTimeFormat("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
        }).format(new Date(isoString));
    };

    const formatAmount = (amount, direction) => {
        const formatted = new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
        }).format(amount);
        return direction === "DEBIT" ? `-${formatted}` : `+${formatted}`;
    };

    const truncateId = (uuid) =>
        `${uuid.slice(0, 8)}...${uuid.slice(-4)}`;

    return (
        <>
            <CustomerHeader />
            <div className="container mx-auto max-w-6xl py-10 px-4 space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Ledger Entries</h1>
                        <p className="text-sm text-muted-foreground">
                            View your account debit and credit transaction history.
                        </p>
                    </div>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => fetchEntries(pgno)}
                        disabled={loading}
                    >
                        <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                        Refresh
                    </Button>
                </div>

                {/* Error State */}
                {error && (
                    <div className="rounded-md border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
                        {error}
                    </div>
                )}

                {/* Table Container */}
                <div className="rounded-md border bg-card">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date & Time</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Direction</TableHead>
                                <TableHead>Transaction ID</TableHead>
                                <TableHead>Entry ID</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loading ? (
                                Array.from({ length: 5 }).map((_, idx) => (
                                    <TableRow key={idx}>
                                        <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                                        <TableCell><Skeleton className="h-4 w-28" /></TableCell>
                                        <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                                        <TableCell><Skeleton className="h-4 w-28" /></TableCell>
                                        <TableCell><Skeleton className="h-4 w-28" /></TableCell>
                                        <TableCell className="text-right"><Skeleton className="h-4 w-16 ml-auto" /></TableCell>
                                    </TableRow>
                                ))
                            ) : entries.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                                        No ledger entries found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                entries.map((entry) => {
                                    const isDebit = entry.direction === "DEBIT";
                                    return (
                                        <TableRow key={entry.id}>
                                            <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                                                {formatDate(entry.createdAt)}
                                            </TableCell>
                                            <TableCell className="font-medium">{entry.desc}</TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={isDebit ? "destructive" : "default"}
                                                    className="inline-flex items-center gap-1"
                                                >
                                                    {isDebit ? (
                                                        <ArrowUpRight className="h-3 w-3" />
                                                    ) : (
                                                        <ArrowDownLeft className="h-3 w-3" />
                                                    )}
                                                    {entry.direction}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="font-mono text-xs text-muted-foreground">
                                                <button
                                                    onClick={() => handleCopy(entry.transactionId)}
                                                    className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                                                    title={entry.transactionId}
                                                >
                                                    {truncateId(entry.transactionId)}
                                                    {copiedId === entry.transactionId ? (
                                                        <Check className="h-3.5 w-3.5 text-green-600" />
                                                    ) : (
                                                        <Copy className="h-3.5 w-3.5" />
                                                    )}
                                                </button>
                                            </TableCell>
                                            <TableCell className="font-mono text-xs text-muted-foreground">
                                                <button
                                                    onClick={() => handleCopy(entry.id)}
                                                    className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                                                    title={entry.id}
                                                >
                                                    {truncateId(entry.id)}
                                                    {copiedId === entry.id ? (
                                                        <Check className="h-3.5 w-3.5 text-green-600" />
                                                    ) : (
                                                        <Copy className="h-3.5 w-3.5" />
                                                    )}
                                                </button>
                                            </TableCell>
                                            <TableCell
                                                className={`text-right font-mono font-semibold ${isDebit ? "text-red-600 dark:text-red-400" : "text-emerald-600 dark:text-emerald-400"
                                                    }`}
                                            >
                                                {formatAmount(entry.amount, entry.direction)}
                                            </TableCell>
                                        </TableRow>
                                    );
                                })
                            )}
                        </TableBody>
                    </Table>
                </div>

                {/* Pagination Controls */}
                <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">
                        Page <span className="font-medium text-foreground">{pgno}</span>
                    </p>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPgno((prev) => Math.max(1, prev - 1))}
                            disabled={pgno === 1 || loading}
                        >
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            Previous
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPgno((prev) => prev + 1)}
                            disabled={entries.length < limit || loading}
                        >
                            Next
                            <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                    </div>
                </div>
            </div>
        </>);
}
