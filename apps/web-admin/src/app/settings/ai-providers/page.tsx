'use client';

import { useState } from 'react';
import AIProviderForm from '@/components/settings/ai-provider-form';

export default function AIProvidersPage() {
    const [showForm, setShowForm] = useState(false);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">AI Sağlayıcılar</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-all shadow-lg shadow-blue-900/20"
                >
                    {showForm ? 'Vazgeç' : 'Yeni Sağlayıcı Ekle'}
                </button>
            </div>

            {showForm && (
                <AIProviderForm onSuccess={() => setShowForm(false)} />
            )}

            <div className="grid gap-4">
                {/* Placeholder for Provider List */}
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl hover:border-slate-700 transition-all">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-xl font-semibold">OpenAI</h3>
                            <p className="text-slate-400 text-sm">Type: openai | Default Model: gpt-4o</p>
                        </div>
                        <span className="bg-emerald-500/10 text-emerald-500 text-xs px-2 py-1 rounded-full border border-emerald-500/20">
                            Aktif
                        </span>
                    </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl hover:border-slate-700 transition-all">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-xl font-semibold">Anthropic</h3>
                            <p className="text-slate-400 text-sm">Type: anthropic | Default Model: claude-3-5-sonnet</p>
                        </div>
                        <span className="bg-emerald-500/10 text-emerald-500 text-xs px-2 py-1 rounded-full border border-emerald-500/20">
                            Aktif
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
