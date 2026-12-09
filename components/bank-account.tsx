import Image from 'next/image';
import { foundation } from '@/lib/content';
import { CopyAccountButton } from './copy-account-button';

export function BankAccount({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'mt-7 text-[13px]' : 'mt-6 max-w-xl rounded-2xl border border-white/15 bg-white/[0.035] px-5 py-5 sm:px-7'}>
      <p className={compact ? 'text-xs font-semibold uppercase tracking-widest' : 'text-[11px] font-bold uppercase tracking-[0.2em] text-amber-500'}>
        Numer konta Fundacji
      </p>
      <div className="mt-3 mb-2 flex flex-wrap items-center gap-x-3 gap-y-2">
        <Image
          src="/assets/banks/erste-bank-polska.svg"
          alt=""
          width={523}
          height={151}
          style={{ backgroundColor: "#2870ed" }}
          className={`block shrink-0 rounded-lg object-contain ${compact ? 'h-8 w-24 px-3 py-1.5' : 'h-10 w-28 px-3 py-2'}`}
        />
        <span className="opacity-80">{foundation.bankName}</span>
      </div>
      <p className="mt-1 select-all text-balance font-semibold tabular-nums">{foundation.bankAccount}</p>
      <CopyAccountButton
        account={foundation.bankAccount}
        className="mt-1 min-h-10 cursor-pointer text-left text-xs font-semibold underline underline-offset-4 hover:no-underline"
      />
    </div>
  );
}
