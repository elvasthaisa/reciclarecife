'use client';

import { useRouter } from "next/navigation";

export default function BrandLogo() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push('/')}
      className="flex cursor-pointer items-center gap-3"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2ECC71] to-[#6FCF97] shadow-lg">
        <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </div>
      <div className="text-left">
        <h1 className="text-xl font-bold text-[#1a1a1a]">ReciclaRecife</h1>
        <p className="text-xs text-[#4F4F4F]">Descarte Inteligente</p>
      </div>
    </button>
  );
}