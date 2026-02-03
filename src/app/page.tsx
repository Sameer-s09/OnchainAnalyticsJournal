"use client";

import { useState } from 'react';
import { AddressInput } from '@/components/layout/AddressInput';
import { DashboardView } from '@/components/dashboard/DashboardView';

export default function Home() {
  const [address, setAddress] = useState<string | null>(null);

  if (!address) {
    return <AddressInput onConnect={setAddress} />;
  }

  return <DashboardView address={address} onDisconnect={() => setAddress(null)} />;
}

