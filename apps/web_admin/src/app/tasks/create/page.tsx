'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateTaskPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        task_type: 'coding',
        scope: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const resp = await fetch('http://localhost:8000/api/v1/tasks/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    scope: formData.scope ? formData.scope.split(',').map(s => s.trim()) : []
                }),
            });
            if (resp.ok) {
                const data = await resp.json();
                router.push(`/tasks/${data.id}`);
            }
        } catch (err) {
            console.error(err);
            alert('Görev oluşturulurken hata oluştu.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h2 className="text-3xl font-bold">Yeni Görev Başlat</h2>
                <p className="text-slate-400 mt-2">Ajan rolünü seçin ve yapmak istediğiniz işlemi tarif edin.</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-8 rounded-2xl space-y-6 shadow-xl">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Görev Başlığı</label>
                    <input
                        type="text"
                        required
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 focus:border-blue-500 outline-none transition-all"
                        placeholder="Örn: Kullanıcı giriş sayfasını düzelt"
                        value={formData.title}
                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                    />
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Ajan Rolü (Task Type)</label>
                        <select
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 focus:border-blue-500 outline-none transition-all appearance-none"
                            value={formData.task_type}
                            onChange={e => setFormData({ ...formData, task_type: e.target.value })}
                        >
                            <option value="coding">Coding Agent</option>
                            <option value="analyst">Analyst Agent</option>
                            <option value="architect">Architect Agent</option>
                            <option value="devops">DevOps Agent</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Kapsam (Scope - Virgülle ayırın)</label>
                        <input
                            type="text"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 focus:border-blue-500 outline-none transition-all"
                            placeholder="src/app, api/v1"
                            value={formData.scope}
                            onChange={e => setFormData({ ...formData, scope: e.target.value })}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Açıklama / Prompt</label>
                    <textarea
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 h-32 focus:border-blue-500 outline-none transition-all resize-none"
                        placeholder="Yapılacak işi detaylıca buraya yazın..."
                        value={formData.description}
                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-900/30 disabled:opacity-50 flex justify-center items-center gap-2"
                >
                    {loading ? 'İşleniyor...' : (
                        <>
                            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                            Görevi Başlat
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}
