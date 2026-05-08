/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ReactNode } from 'react';
import { Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card } from '../component-ui/ui/card';
import { Badge } from '../component-ui/ui/bedge';
import { Avatar, AvatarFallback, AvatarImage } from '../component-ui/ui/avatar';

export function StatCard({ title, value, change, positive = false }: { title: string, value: string, change: string, positive?: boolean }) {
    return (
        <Card className="p-6 rounded-2xl border border-slate-200 shadow-sm transition-all hover:border-brand-primary/20">
            <div className="flex justify-between items-start mb-4">
                <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest">{title}</p>
                <div className="p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-400"><Activity size={12} /></div>
            </div>
            <h4 className="text-2xl font-bold mb-2 text-slate-900">{value}</h4>
            <div className={`flex items-center gap-1 text-[11px] font-bold ${positive ? 'text-green-600' : 'text-brand-primary'}`}>
                {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {change}
                <span className="ml-1 opacity-30 text-slate-500 font-medium">vs last month</span>
            </div>
        </Card>
    );
}

export function ProjectRow({ name, status, color, progress }: { name: string, status: string, color: string, progress: number }) {
    return (
        <tr className="hover:bg-slate-50/80 transition-colors group cursor-pointer">
            <td className="px-8 py-5">
                <div className="flex items-center gap-3">
                    <div className={`w-1.5 h-1.5 rounded-full ${color}`} />
                    <span className="text-sm font-bold text-slate-800">{name}</span>
                </div>
            </td>
            <td className="px-8 py-5">
                <Badge variant="secondary" className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 border-none">
                    {status}
                </Badge>
            </td>
            <td className="px-8 py-5">
                <div className="flex -space-x-2">
                    <Avatar className="w-8 h-8 border-2 border-white">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}1`} />
                        <AvatarFallback>A</AvatarFallback>
                    </Avatar>
                    <Avatar className="w-8 h-8 border-2 border-white">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}2`} />
                        <AvatarFallback>B</AvatarFallback>
                    </Avatar>
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">+3</div>
                </div>
            </td>
            <td className="px-8 py-5 text-right">
                <div className="flex items-center justify-end gap-3">
                    <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${color}`} style={{ width: `${progress}%` }} />
                    </div>
                    <span className="text-xs font-bold opacity-40">{progress}%</span>
                </div>
            </td>
        </tr>
    );
}

export function NavItem({ icon, label, active = false, onClick }: { icon: ReactNode, label: string, active?: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active
                ? 'bg-brand-primary/10 text-brand-primary font-bold'
                : 'opacity-50 hover:opacity-100 hover:bg-black/5 font-medium'
                }`}
        >
            {icon}
            <span className="text-sm">{label}</span>
        </button>
    );
}
