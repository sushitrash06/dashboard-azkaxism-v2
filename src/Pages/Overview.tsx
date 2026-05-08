/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Plus, MoreVertical } from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from 'recharts';
import { StatCard, ProjectRow } from './Shared';
import { Card, CardContent, CardHeader, CardTitle } from '../component-ui/ui/card';
import { Button } from '../component-ui/ui/button';

const data = [
    { name: 'Mon', active: 4000, new: 2400 },
    { name: 'Tue', active: 3000, new: 1398 },
    { name: 'Wed', active: 2000, new: 9800 },
    { name: 'Thu', active: 2780, new: 3908 },
    { name: 'Fri', active: 1890, new: 4800 },
    { name: 'Sat', active: 2390, new: 3800 },
    { name: 'Sun', active: 3490, new: 4300 },
];

const barData = [
    { name: 'Direct', value: 400 },
    { name: 'Social', value: 300 },
    { name: 'Organic', value: 200 },
    { name: 'Ads', value: 278 },
];

export default function OverviewContent() {
    return (
        <div className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Revenue" value="$54,232" change="+12.5%" positive />
                <StatCard title="Active Users" value="1,244" change="+3.2%" positive />
                <StatCard title="Conversion" value="3.42%" change="-0.4%" />
                <StatCard title="Bounce Rate" value="24.8%" change="-1.4%" positive />
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 p-6 overflow-hidden border-slate-200 shadow-sm">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h4 className="font-bold text-slate-800">Usage Analytics</h4>
                            <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">Platform Activity</p>
                        </div>
                        <div className="flex gap-1 p-1 bg-slate-50 rounded-lg">
                            <Button size="sm" variant="outline" className="h-7 px-3 bg-white text-[10px] font-bold">Week</Button>
                            <Button size="sm" variant="ghost" className="h-7 px-3 text-[10px] font-bold text-slate-500">Month</Button>
                        </div>
                    </div>
                    <CardContent className="p-0">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'rgba(0,0,0,0.4)', fontWeight: 600 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'rgba(0,0,0,0.4)', fontWeight: 600 }} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}
                                    />
                                    <Area type="monotone" dataKey="active" stroke="var(--color-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorActive)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="p-6 overflow-hidden border-slate-200 shadow-sm">
                    <CardHeader className="p-0 mb-8 flex flex-row items-center justify-between space-y-0">
                        <div>
                            <h3 className="font-bold text-slate-800">Distribution</h3>
                            <p className="text-xs opacity-50">Channel performance</p>
                        </div>
                        <MoreVertical size={16} className="opacity-30" />
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={barData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'rgba(0,0,0,0.4)', fontWeight: 600 }} dy={10} />
                                    <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }} />
                                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                                        {barData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={index === 0 ? 'var(--color-primary)' : 'var(--color-accent)'} opacity={0.8} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <CardHeader className="px-8 py-6 border-b border-slate-100 flex flex-row items-center justify-between space-y-0">
                    <CardTitle className="text-base font-bold text-slate-800">Recent Projects</CardTitle>
                    <Button size="sm" className="h-9 px-4 font-bold flex items-center gap-2">
                        <Plus size={14} /> New Project
                    </Button>
                </CardHeader>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50">
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40">Project</th>
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40">Status</th>
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40">Contributors</th>
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40 text-right">Progress</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            <ProjectRow name="Design System Refactor" status="In Progress" color="bg-brand-primary" progress={65} />
                            <ProjectRow name="Azkaxism Public API" status="Completed" color="bg-green-500" progress={100} />
                            <ProjectRow name="Marketing Dashboard" status="Review" color="bg-amber-500" progress={82} />
                            <ProjectRow name="Internal CRM Tool" status="On Hold" color="bg-slate-400" progress={10} />
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
