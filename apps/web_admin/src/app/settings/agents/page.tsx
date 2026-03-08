'use client';

import { useEffect, useState } from 'react';

export default function AgentRolesPage() {
    const [assignments, setAssignments] = useState([]);
    const [providers, setProviders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetch('http://localhost:8000/api/v1/agent-assignments/').then(res => res.json()),
            fetch('http://localhost:8000/api/v1/ai-providers/').then(res => res.json())
        ]).then(([assignData, providerData]) => {
            setAssignments(assignData);
            setProviders(providerData);
            setLoading(false);
        });
    }, []);

    const handleUpdate = async (role: string, providerId: string, model: string) => {
        try {
            const resp = await fetch(`http://localhost:8000/api/v1/agent-assignments/${role}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ provider_id: providerId, model_name: model, is_active: true }),
            });
            if (resp.ok) {
                alert(`${role} rolü güncellendi.`);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const roles = ['coding', 'analyst', 'architect', 'devops'];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold">Ajan Rolleri ve Atamalar</h2>
                <p className="text-slate-400 mt-2">Her görev tipi için hangi AI sağlayıcısının kullanılacağını belirleyin.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {roles.map(role => {
                    const assignment = assignments.find((a: any) => a.agent_role === role);
                    return (
                        <div key={role} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-bold capitalize">{role} Agent</h3>
                                <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${assignment ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-slate-500/10 text-slate-500 border-slate-500/20'}`}>
                                    {assignment ? 'Yapılandırıldı' : 'Beklemede'}
                                </span>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <label className="text-xs text-slate-500 uppercase font-bold">Sağlayıcı</label>
                                    <select
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-sm outline-none focus:border-blue-500"
                                        defaultValue={assignment?.provider_id || ''}
                                        onChange={(e) => handleUpdate(role, e.target.value, assignment?.model_name || '')}
                                    >
                                        <option value="">Seçin...</option>
                                        {providers.map((p: any) => (
                                            <option key={p.id} value={p.id}>{p.name} ({p.provider_type})</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-slate-500 uppercase font-bold">Model (Opsiyonel)</label>
                                    <input
                                        type="text"
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-sm outline-none focus:border-blue-500"
                                        placeholder="Örn: gpt-4-turbo"
                                        defaultValue={assignment?.model_name || ''}
                                        onBlur={(e) => handleUpdate(role, assignment?.provider_id || '', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
