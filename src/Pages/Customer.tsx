/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Plus, Search, ChevronRight, Mail, ExternalLink } from 'lucide-react';
import { Button } from '../component-ui/ui/button';
import { Input } from '../component-ui/ui/input';
import { Card, CardHeader } from '../component-ui/ui/card';
import { Badge } from '../component-ui/ui/bedge';
import { Avatar, AvatarFallback, AvatarImage } from '../component-ui/ui/avatar';


export default function CustomersContent() {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="text-xl font-bold text-slate-800">Customer Database</h3>
                    <p className="text-sm text-slate-500">Manage and segment your user base efficiently.</p>
                </div>
                <Button className="h-10 px-6 font-bold flex items-center gap-2">
                    <Plus size={16} /> Add Customer
                </Button>
            </div>

            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <Input placeholder="Search name, email, or id..." className="pl-10 h-10 border-slate-200" />
                </div>
                <Button variant="outline" className="h-10 px-4 flex items-center gap-2">
                    Status: All <ChevronRight size={14} className="rotate-90" />
                </Button>
                <Button variant="outline" className="h-10 px-4 flex items-center gap-2">
                    Date: Monthly <ChevronRight size={14} className="rotate-90" />
                </Button>
            </div>

            <Card className="p-0 overflow-hidden border-slate-200 shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50">
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40">Customer</th>
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40">Status</th>
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40">Created At</th>
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40">Total Spent</th>
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            <CustomerRow name="Sarah Connor" email="sarah@resistance.net" status="Active" date="May 12, 2026" spent="$4,200" avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" />
                            <CustomerRow name="John Wick" email="babayaga@continental.hu" status="Banned" date="Feb 24, 2026" spent="$32,800" avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=John" />
                            <CustomerRow name="Peter Parker" email="spidey@dailybugle.com" status="Active" date="Apr 01, 2026" spent="$120" avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Peter" />
                            <CustomerRow name="Bruce Wayne" email="boss@wayne.corp" status="V.I.P" date="Jan 01, 2026" spent="$1,240,000" avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Bruce" />
                            <CustomerRow name="Diana Prince" email="diana@themyscira.com" status="Active" date="Mar 15, 2026" spent="$8,400" avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Diana" />
                        </tbody>
                    </table>
                </div>
                <CardHeader className="p-4 border-t border-slate-100 flex flex-row items-center justify-between space-y-0 bg-slate-50/30">
                    <p className="text-xs text-slate-500 font-medium">Showing 5 out of 1,244 customers</p>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" disabled className="h-8 text-xs font-bold">Prev</Button>
                        <Button variant="outline" size="sm" className="h-8 text-xs font-bold">Next</Button>
                    </div>
                </CardHeader>
            </Card>
        </div>
    );
}

function CustomerRow({ name, email, status, date, spent, avatar }: { name: string, email: string, status: string, date: string, spent: string, avatar: string }) {
    return (
        <tr className="hover:bg-slate-50/50 transition-colors group">
            <td className="px-8 py-4">
                <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-slate-100 shadow-sm">
                        <AvatarImage src={avatar} />
                        <AvatarFallback>{name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="text-sm font-bold text-slate-800">{name}</p>
                        <p className="text-[11px] text-slate-400 font-medium">{email}</p>
                    </div>
                </div>
            </td>
            <td className="px-8 py-4">
                <Badge variant="outline" className={`text-[10px] font-black uppercase tracking-widest border-none px-2 py-0.5 ${status === 'Active' ? 'bg-green-100 text-green-700' :
                    status === 'Banned' ? 'bg-red-100 text-red-700' :
                        status === 'V.I.P' ? 'bg-indigo-100 text-indigo-700' :
                            'bg-slate-100 text-slate-700'
                    }`}>
                    {status}
                </Badge>
            </td>
            <td className="px-8 py-4 text-xs font-bold text-slate-400">{date}</td>
            <td className="px-8 py-4 text-sm font-black text-slate-900">{spent}</td>
            <td className="px-8 py-4 text-right">
                <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400"><Mail size={16} /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400"><ExternalLink size={16} /></Button>
                </div>
            </td>
        </tr>
    );
}
