'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function TasksPage() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8000/api/v1/tasks/')
            .then(res => res.json())
            .then(data => {
                setTasks(data);
                setLoading(false);
            })
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">Görevler</h2>
                <Link
                    href="/tasks/create"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-all"
                >
                    Yeni Görev
                </Link>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                <table className="w-full text-left">
                    <thead className="bg-slate-950 border-b border-slate-800 text-slate-400 text-sm">
                        <tr>
                            <th className="px-6 py-4 font-medium uppercase tracking-wider">Durum</th>
                            <th className="px-6 py-4 font-medium uppercase tracking-wider">Başlık</th>
                            <th className="px-6 py-4 font-medium uppercase tracking-wider">Tip</th>
                            <th className="px-6 py-4 font-medium uppercase tracking-wider">Tarih</th>
                            <th className="px-6 py-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {tasks.map((task: any) => (
                            <tr key={task.id} className="hover:bg-slate-800/50 transition-colors group">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${task.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                                            task.status === 'executing' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20 animate-pulse' :
                                                task.status === 'failed' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                                                    'bg-slate-500/10 text-slate-500 border-slate-500/20'
                                        }`}>
                                        {task.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-medium">{task.title}</td>
                                <td className="px-6 py-4 text-slate-400 text-sm">{task.task_type}</td>
                                <td className="px-6 py-4 text-slate-400 text-sm">
                                    {new Date(task.created_at).toLocaleDateString('tr-TR')}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <Link href={`/tasks/${task.id}`} className="text-blue-400 hover:text-blue-300 text-sm font-semibold flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                                        Detaylar →
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {tasks.length === 0 && !loading && (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-slate-500 italic">
                                    Henüz bir görev bulunmuyor.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
