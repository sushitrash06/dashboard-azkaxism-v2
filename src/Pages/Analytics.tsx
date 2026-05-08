/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Calendar, Filter, Download } from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart as RePieChart,
    Pie,
    Cell
} from 'recharts';
import { Button } from '../component-ui/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../component-ui/ui/card';

const data = [
    { name: 'Mon', active: 4000, new: 2400 },
    { name: 'Tue', active: 3000, new: 1398 },
    { name: 'Wed', active: 2000, new: 9800 },
    { name: 'Thu', active: 2780, new: 3908 },
    { name: 'Fri', active: 1890, new: 4800 },
    { name: 'Sat', active: 2390, new: 3800 },
    { name: 'Sun', active: 3490, new: 4300 },
];

const pieData = [
    { name: 'Mobile', value: 400, color: 'var(--color-primary)' },
    { name: 'Desktop', value: 300, color: 'var(--color-accent)' },
    { name: 'Tablet', value: 100, color: '#f59e0b' },
];

export default function AnalyticsContent() {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="text-xl font-bold text-slate-800">Detailed Analytics</h3>
                    <p className="text-sm text-slate-500">Deeper insights into your platform's performance.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="h-9 flex items-center gap-2">
                        <Calendar size={14} /> Last 30 Days
                    </Button>
                    <Button variant="outline" size="sm" className="h-9 flex items-center gap-2">
                        <Filter size={14} /> Filter
                    </Button>
                </div>
            </div>

            <div className="grid lg:grid-cols-4 gap-6">
                <Card className="lg:col-span-3 p-6 border-slate-200 shadow-sm">
                    <CardHeader className="px-0 pt-0 border-b border-slate-100 pb-4 mb-6">
                        <CardTitle className="text-lg">Traffic Acquisition</CardTitle>
                        <CardDescription>User entry points and referral data</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="h-[350px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                    <YAxis axisLine={false} tickLine={false} />
                                    <Tooltip />
                                    <Area type="monotone" dataKey="active" stackId="1" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.4} />
                                    <Area type="monotone" dataKey="new" stackId="1" stroke="var(--color-accent)" fill="var(--color-accent)" fillOpacity={0.2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="p-6 border-slate-200 shadow-sm">
                    <CardHeader className="px-0 pt-0 border-b border-slate-100 pb-4 mb-6">
                        <CardTitle className="text-lg">Device Split</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="h-[250px] mb-8">
                            <ResponsiveContainer width="100%" height="100%">
                                <RePieChart>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </RePieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="space-y-4">
                            {pieData.map((item, i) => (
                                <div key={i} className="flex justify-between items-center">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                                        <span className="text-xs font-bold text-slate-600">{item.name}</span>
                                    </div>
                                    <span className="text-xs font-bold text-slate-900">{Math.round(item.value / 8)}0%</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card className="p-0 overflow-hidden border-slate-200 shadow-sm">
                <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800">UTM Campaign Results</h3>
                    <Button variant="ghost" size="sm" className="text-xs font-bold text-brand-primary">
                        Export CSV <Download size={14} className="ml-2" />
                    </Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50">
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40">Campaign</th>
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40">Visitors</th>
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40">CTR</th>
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40">Revenue</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            <AnalyticsRow campaign="Spring Sale 2026" visitors={12040} ctr="4.2%" revenue="$12,400" />
                            <AnalyticsRow campaign="Instagram Influencers" visitors={8320} ctr="2.8%" revenue="$4,200" />
                            <AnalyticsRow campaign="Google Search Ads" visitors={45000} ctr="1.4%" revenue="$32,800" />
                            <AnalyticsRow campaign="Newsletter Q2" visitors={2100} ctr="12.5%" revenue="$8,100" />
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}

function AnalyticsRow({ campaign, visitors, ctr, revenue }: { campaign: string, visitors: number, ctr: string, revenue: string }) {
    return (
        <tr className="hover:bg-slate-50/50 transition-colors">
            <td className="px-8 py-5 font-bold text-sm text-slate-800">{campaign}</td>
            <td className="px-8 py-5 text-sm text-slate-500">{visitors.toLocaleString()}</td>
            <td className="px-8 py-5 text-sm font-bold text-green-600">{ctr}</td>
            <td className="px-8 py-5 text-sm font-bold text-slate-900">{revenue}</td>
        </tr>
    );
}
