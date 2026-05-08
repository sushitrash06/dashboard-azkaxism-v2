/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FileText } from 'lucide-react';
import { Button } from '../component-ui/ui/button';
import { Card } from '../component-ui/ui/card';
import { Badge } from '../component-ui/ui/bedge';

export default function ReportsContent() {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center text-slate-800">
                <div>
                    <h3 className="text-xl font-bold">System Reports</h3>
                    <p className="text-sm text-slate-500">Automated and manually generated financial documents.</p>
                </div>
                <Button className="h-10 px-6 font-bold flex items-center gap-2">
                    <FileText size={16} /> Generate Custom
                </Button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <Card className="p-6 border-l-4 border-l-brand-primary border-slate-200 shadow-sm">
                    <h4 className="text-[10px] font-bold opacity-50 uppercase tracking-widest mb-1">Financial Report</h4>
                    <p className="text-2xl font-bold mb-4">Q1 2026</p>
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="sm" className="h-8 text-[10px] uppercase font-bold tracking-widest">Download PDF</Button>
                        <span className="text-[10px] text-slate-400 font-bold">Ready: Oct 12</span>
                    </div>
                </Card>
                <Card className="p-6 border-l-4 border-l-green-500 border-slate-200 shadow-sm">
                    <h4 className="text-[10px] font-bold opacity-50 uppercase tracking-widest mb-1">User Growth</h4>
                    <p className="text-2xl font-bold mb-4">Daily Sync</p>
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="sm" className="h-8 text-[10px] uppercase font-bold tracking-widest">Download CSV</Button>
                        <span className="text-[10px] text-slate-400 font-bold">Ready: Just Now</span>
                    </div>
                </Card>
                <Card className="p-6 border-l-4 border-l-amber-500 border-slate-200 shadow-sm">
                    <h4 className="text-[10px] font-bold opacity-50 uppercase tracking-widest mb-1">Security Audit</h4>
                    <p className="text-2xl font-bold mb-4">Weekly Scan</p>
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="sm" className="h-8 text-[10px] uppercase font-bold tracking-widest">View Online</Button>
                        <span className="text-[10px] text-slate-400 font-bold">Ready: Yesterday</span>
                    </div>
                </Card>
            </div>

            <Card className="p-0 overflow-hidden border-slate-200 shadow-sm">
                <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800">Processing Logs</h3>
                    <Badge className="bg-slate-100 text-slate-500 hover:bg-slate-100 animate-pulse">Running Background Sync...</Badge>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50">
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40">File Name</th>
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40">Format</th>
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40">Status</th>
                                <th className="px-8 py-4 text-[10px] uppercase font-bold tracking-widest opacity-40 text-right">Progress</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            <ReportRow name="inventory_snapshot_july.xlsx" type="Excel" status="Completed" progress={100} />
                            <ReportRow name="customer_behavior_mining.pdf" type="PDF" status="Processing" progress={45} />
                            <ReportRow name="api_error_logs_weekly.csv" type="CSV" status="Completed" progress={100} />
                            <ReportRow name="infrastructure_cost_projection.png" type="Image" status="Scheduled" progress={0} />
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}

function ReportRow({ name, type, status, progress }: { name: string, type: string, status: 'Completed' | 'Processing' | 'Scheduled', progress: number }) {
    return (
        <tr className="hover:bg-slate-50/50 transition-colors">
            <td className="px-8 py-5">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-100 rounded-lg text-slate-400"><FileText size={16} /></div>
                    <span className="text-sm font-bold text-slate-800">{name}</span>
                </div>
            </td>
            <td className="px-8 py-5">
                <Badge className="bg-slate-100 text-slate-500 text-[10px] shadow-none uppercase font-black tracking-widest border-none">{type}</Badge>
            </td>
            <td className="px-8 py-5">
                <span className={`text-[11px] font-bold ${status === 'Completed' ? 'text-green-600' :
                        status === 'Processing' ? 'text-amber-500' :
                            'text-slate-400'
                    }`}>{status}</span>
            </td>
            <td className="px-8 py-5 text-right">
                <div className="flex items-center justify-end gap-3">
                    <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${status === 'Processing' ? 'bg-amber-500 animate-pulse' : 'bg-green-500'}`} style={{ width: `${progress}%` }} />
                    </div>
                    <span className="text-[10px] font-black text-slate-300">{progress}%</span>
                </div>
            </td>
        </tr>
    );
}
