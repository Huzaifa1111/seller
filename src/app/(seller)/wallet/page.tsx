 
'use client';

import TransactionsStats from './transaction-states';
import TransactionHistoryTable from './transaction-history-table';
import { useSearchParams } from 'next/navigation';
 


export default function WalletComponent() {
  const searchParams = useSearchParams()
  const sellerId = searchParams.get('sellerId')
  return (
    <div className="grid grid-cols-6 gap-6 @container">
      <TransactionsStats className="col-span-full" sellerId={sellerId}/>
      <TransactionHistoryTable className="col-span-full"  sellerId={sellerId}/>
    </div>
  );
}
