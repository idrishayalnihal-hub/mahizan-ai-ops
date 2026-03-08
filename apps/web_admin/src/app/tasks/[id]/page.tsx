'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

export default function TaskDetailPage() {
    const { id } = useParams();
    const [task, setTask] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTask = () => {
            fetch(`http://localhost:8000/api/v1/tasks/${id}`)
                .then(res => res.json())
                .then(data => {
                    setTask(data);
                    setLoading(false);
                })
                .catch(err => console.error(err));
        };

        fetchTask();
        const interval = setInterval(fetchTask, 3000); // Polling for updates
        return () => clearInterval(interval);
    }, [id]);

    if (loading || !task) return <div className="p-8 text-center text-slate-500">Yükleniyor...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-3xl font-bold">{task.title}</h2>
                    <p className="text-slate-400 mt-2">{task.description}</p>
                </div>
                <div className={`px-4 py-2 rounded-xl text-sm font-bold border ${task.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                        task.status === 'executing' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                            'bg-slate-500/10 text-slate-500 border-slate-500/20'
                    }`}>
                    {task.status.toUpperCase()}
                </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                    <label className="text-xs text-slate-500 uppercase font-bold">Ajan Tipi</label>
                    <p className="text-lg font-semibold text-blue-400 capitalize">{task.task_type}</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                    <label className="text-xs text-slate-500 uppercase font-bold">Sağlayıcı</label>
                    <p className="text-lg font-semibold text-emerald-400">{task.provider_id ? 'Bağlı' : 'Müsait Değil'}</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                    <label className="text-xs text-slate-500 uppercase font-bold">Model</label>
                    <p className="text-lg font-semibold text-purple-400">{task.model_name || 'Otomatik'}</p>
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="text-xl font-bold border-b border-slate-800 pb-2">İş Akışı Zaman Çizelgesi (Timeline)</h3>
                <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 before:w-0.5 before:bg-slate-800 before:h-full py-4">
                    {task.steps.map((step: any, index: number) => (
                        <div key={step.id} className="relative pl-12">
                            <span className={`absolute left-2.5 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-slate-950 z-10 ${step.status === 'completed' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' :
                                    step.status === 'executing' ? 'bg-blue-500 animate-ping' :
                                        'bg-slate-700'
                                }`} />
                            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-lg border-l-4 border-l-blue-500/50">
                                <div className="flex justify-between items-center mb-2">
                                    <h4 className="font-bold text-slate-200">{step.step_name}</h4>
                                    <span className="text-xs text-slate-500">
                                        {new Date(step.created_at).toLocaleTimeString()}
                                    </span>
                                </div>
                                <p className="text-sm text-slate-400 font-mono bg-slate-950 p-2 rounded-lg border border-slate-800/50">
                                    {step.log_output}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
