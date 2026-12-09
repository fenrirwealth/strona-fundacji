import { foundation } from '@/lib/content';
import { CopyAccountButton } from './copy-account-button';

export function BankAccount({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'mt-7 text-[13px]' : 'mt-6 max-w-xl rounded-2xl border border-white/15 bg-white/[0.035] px-5 py-5 sm:px-7'}>
      <p className={compact ? 'text-xs font-semibold uppercase tracking-widest' : 'text-[11px] font-bold uppercase tracking-[0.2em] text-amber-500'}>
        Numer konta Fundacji
      </p>
      <p className="mt-2 opacity-80">{foundation.bankName}</p>
      <p className="mt-1 select-all text-balance font-semibold tabular-nums">{foundation.bankAccount}</p>
      <CopyAccountButton
        account={foundation.bankAccount}
        className="mt-1 min-h-10 cursor-pointer text-left text-xs font-semibold underline underline-offset-4 hover:no-underline"
      />
    </div>
  );
}
