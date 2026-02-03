import { Connection } from '@solana/web3.js';

/**
 * Solana RPC Connection Configuration
 * Using devnet to avoid rate limiting issues with public mainnet
 * 
 * For production, use one of these options:
 * 1. Helius (Recommended): https://helius.dev
 * 2. QuickNode: https://quicknode.com
 * 3. Alchemy: https://alchemy.com
 * 
 * Set NEXT_PUBLIC_SOLANA_RPC_URL in your .env.local file
 */

// Use environment variable if available, otherwise use devnet
// Devnet is more reliable for development and doesn't have rate limiting
const RPC_ENDPOINT = process.env.NEXT_PUBLIC_SOLANA_RPC_URL || 'https://api.devnet.solana.com';

// Create connection instance
export const connection = new Connection(RPC_ENDPOINT, {
    commitment: 'confirmed',
    confirmTransactionInitialTimeout: 60000,
});

// Helper to check connection health
export async function checkConnection(): Promise<boolean> {
    try {
        const version = await connection.getVersion();
        console.log('Connected to Solana RPC:', version);
        return true;
    } catch (error) {
        console.error('Failed to connect to Solana RPC:', error);
        return false;
    }
}
