import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ProjectDetail({ params }: { params: { id: string } }) {
  // In a real app, you would fetch data based on params.id
  // For now, we will just display the ID to prove it works
  
  return (
    <main className="min-h-screen bg-white p-6 md:p-20">
      <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-8 transition-colors">
        <ArrowLeft size={20} /> Back to Portfolio
      </Link>

      <h1 className="text-5xl font-bold text-slate-900 capitalize mb-6">
        {params.id.replace(/-/g, ' ')}
      </h1>

      <div className="p-8 bg-slate-50 rounded-2xl border border-slate-200">
        <p className="text-xl text-slate-600">
          This is the detailed page for <strong>{params.id}</strong>.
        </p>
        <br />
        <p className="text-slate-500">
          You can add your detailed screenshots, long descriptions, and case study details here later!
        </p>
      </div>
    </main>
  );
}