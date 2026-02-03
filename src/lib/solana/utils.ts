import { PublicKey } from '@solana/web3.js';

/**
 * Validate if a string is a valid Solana public key
 */
export function isValidSolanaAddress(address: string): boolean {
    try {
        new PublicKey(address);
        return true;
    } catch {
        return false;
    }
}

/**
 * Truncate a Solana address for display
 * Example: "8xF4...j9Lq"
 */
export function truncateAddress(address: string, chars: number = 4): string {
    if (address.length <= chars * 2) return address;
    return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

/**
 * Format SOL amount with proper decimals
 */
export function formatSOL(amount: number): string {
    return amount.toFixed(4) + ' SOL';
}

/**
 * Get Solscan URL for a transaction
 */
export function getSolscanUrl(signature: string, cluster: 'mainnet' | 'devnet' = 'mainnet'): string {
    const baseUrl = cluster === 'mainnet'
        ? 'https://solscan.io/tx/'
        : 'https://solscan.io/tx/?cluster=devnet';
    return `${baseUrl}${signature}`;
}
