'use client';

import { useState } from 'react';

export default function AIProviderForm({ onSuccess }: { onSuccess: () => void }) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        provider_name: '',
        provider_type: 'openai',
        api_key_encrypted: '',
        base_url: '',
        default_model: '',
        is_active: true,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const resp = await fetch('http://localhost:8000/api/v1/ai-providers/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            if (resp.ok) {
                onSuccess();
                alert('Sağlayıcı başarıyla eklendi.');
            }
        } catch (err) {
            console.error(err);
            alert('Hata oluştu.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-4">
            <h3 className="text-xl font-semibold mb-4 text-blue-400">Yeni Sağlayıcı Ekle</h3>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm text-slate-400">Sağlayıcı Adı</label>
                    <input
                        type="text"
                        required
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 focus:border-blue-500 outline-none"
                        placeholder="Örn: OpenAI Ana Hesabı"
                        value={formData.provider_name}
                        onChange={e => setFormData({ ...formData, provider_name: e.target.value })}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm text-slate-400">Tip</label>
                    <select
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 focus:border-blue-500 outline-none"
                        value={formData.provider_type}
                        onChange={e => setFormData({ ...formData, provider_type: e.target.value })}
                    >
                        <option value="openai">OpenAI</option>
                        <option value="anthropic">Anthropic</option>
                        <option value="gemini">Google Gemini</option>
                        <option value="ollama">Ollama (Local)</option>
                    </select>
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm text-slate-400">API Anahtarı (Şifrelenerek saklanır)</label>
                <input
                    type="password"
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 focus:border-blue-500 outline-none"
                    placeholder="sk-..."
                    value={formData.api_key_encrypted}
                    onChange={e => setFormData({ ...formData, api_key_encrypted: e.target.value })}
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm text-slate-400">Base URL (Opsiyonel)</label>
                    <input
                        type="text"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 focus:border-blue-500 outline-none"
                        placeholder="https://api.openai.com/v1"
                        value={formData.base_url}
                        onChange={e => setFormData({ ...formData, base_url: e.target.value })}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm text-slate-400">Varsayılan Model</label>
                    <input
                        type="text"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 focus:border-blue-500 outline-none"
                        placeholder="gpt-4o"
                        value={formData.default_model}
                        onChange={e => setFormData({ ...formData, default_model: e.target.value })}
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-all disabled:opacity-50"
            >
                {loading ? 'Kaydediliyor...' : 'Sağlayıcıyı Kaydet'}
            </button>
        </form>
    );
}
