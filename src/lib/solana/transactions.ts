import { PublicKey, ParsedTransactionWithMeta, PartiallyDecodedInstruction } from '@solana/web3.js';
import { connection } from './connection';

export interface SolanaTransaction {
    signature: string;
    timestamp: number;
    type: 'transfer' | 'swap' | 'unknown';
    amount: number;
    token: string;
    fee: number;
    status: 'success' | 'failed';
}

/**
 * Fetch transaction signatures for a wallet address
 */
export async function fetchWalletTransactions(
    address: string,
    limit: number = 50
): Promise<string[]> {
    try {
        const publicKey = new PublicKey(address);
        const signatures = await connection.getSignaturesForAddress(publicKey, { limit });
        return signatures.map(sig => sig.signature);
    } catch (error) {
        console.error('Error fetching transactions:', error);
        throw new Error('Failed to fetch transactions. Please check the wallet address.');
    }
}

/**
 * Parse a single transaction by signature
 */
export async function parseTransaction(signature: string): Promise<SolanaTransaction | null> {
    try {
        const tx = await connection.getParsedTransaction(signature, {
            maxSupportedTransactionVersion: 0,
        });

        if (!tx || !tx.meta) {
            return null;
        }

        // Extract basic info
        const timestamp = tx.blockTime ? tx.blockTime * 1000 : Date.now();
        const fee = tx.meta.fee / 1e9; // Convert lamports to SOL
        const status = tx.meta.err ? 'failed' : 'success';

        // Try to determine transaction type and amount
        const { type, amount, token } = extractTransactionDetails(tx);

        return {
            signature,
            timestamp,
            type,
            amount,
            token,
            fee,
            status: status as 'success' | 'failed',
        };
    } catch (error) {
        console.error(`Error parsing transaction ${signature}:`, error);
        return null;
    }
}

/**
 * Extract transaction details (type, amount, token)
 */
function extractTransactionDetails(tx: ParsedTransactionWithMeta): {
    type: 'transfer' | 'swap' | 'unknown';
    amount: number;
    token: string;
} {
    // Default values
    let type: 'transfer' | 'swap' | 'unknown' = 'unknown';
    let amount = 0;
    let token = 'SOL';

    if (!tx.meta) {
        return { type, amount, token };
    }

    // Check for SOL transfers in pre/post balances
    const preBalance = tx.meta.preBalances[0] || 0;
    const postBalance = tx.meta.postBalances[0] || 0;
    const balanceChange = Math.abs((postBalance - preBalance) / 1e9);

    if (balanceChange > 0) {
        type = 'transfer';
        amount = balanceChange;
        token = 'SOL';
    }

    // Check for token transfers in preTokenBalances/postTokenBalances
    if (tx.meta.preTokenBalances && tx.meta.postTokenBalances) {
        const tokenChange = tx.meta.postTokenBalances.length > 0;
        if (tokenChange) {
            type = 'swap'; // Likely a swap if token balances changed
            // You can enhance this to extract actual token amounts
        }
    }

    return { type, amount, token };
}

/**
 * Fetch and parse multiple transactions
 */
export async function fetchAndParseTransactions(
    address: string,
    limit: number = 50
): Promise<SolanaTransaction[]> {
    const signatures = await fetchWalletTransactions(address, limit);

    // Parse transactions in parallel (with some rate limiting)
    const transactions: SolanaTransaction[] = [];

    for (let i = 0; i < signatures.length; i += 5) {
        const batch = signatures.slice(i, i + 5);
        const parsed = await Promise.all(
            batch.map(sig => parseTransaction(sig))
        );
        transactions.push(...parsed.filter((tx): tx is SolanaTransaction => tx !== null));
    }

    return transactions;
}
