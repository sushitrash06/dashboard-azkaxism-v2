/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import {
    BarChart3,
    Users,
    Settings,
    Home,
    PieChart,
    Bell,
    Search
} from 'lucide-react';

import OverviewContent from '../Pages/Overview';
import AnalyticsContent from '../Pages/Analytics';
import CustomersContent from '../Pages/Customer';
import ReportsContent from '../Pages/Report';
import { NavItem } from '../Pages/Shared';
import { Button } from '../component-ui/ui/button';
import { Input } from '../component-ui/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../component-ui/ui/avatar';

// Sub-page components

type ActiveMenu = 'overview' | 'analytics' | 'customers' | 'reports' | 'settings';

export default function Dashboard({ onBackToLanding }: { onBackToLanding: () => void }) {
    const [activeMenu, setActiveMenu] = useState<ActiveMenu>('overview');

    return (
        <div className="flex h-screen bg-brand-bg text-brand-text overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 border-r border-slate-200 bg-brand-surface flex flex-col pt-8 pb-10">
                <div className="px-8 flex items-center gap-2 mb-12">
                    <button
                        onClick={onBackToLanding}
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-xl hover:scale-105 transition-transform"
                        style={{ backgroundColor: 'var(--color-primary)' }}
                    >A</button>
                    <span className="font-bold text-xl tracking-tight">Azkaxism</span>
                </div>

                <nav className="flex-1 px-4 space-y-1">
                    <NavItem
                        icon={<Home size={18} />}
                        label="Overview"
                        active={activeMenu === 'overview'}
                        onClick={() => setActiveMenu('overview')}
                    />
                    <NavItem
                        icon={<BarChart3 size={18} />}
                        label="Analytics"
                        active={activeMenu === 'analytics'}
                        onClick={() => setActiveMenu('analytics')}
                    />
                    <NavItem
                        icon={<Users size={18} />}
                        label="Customers"
                        active={activeMenu === 'customers'}
                        onClick={() => setActiveMenu('customers')}
                    />
                    <NavItem
                        icon={<PieChart size={18} />}
                        label="Reports"
                        active={activeMenu === 'reports'}
                        onClick={() => setActiveMenu('reports')}
                    />
                    <div className="pt-8 pb-2 px-4 text-[10px] font-bold uppercase tracking-widest opacity-30">System</div>
                    <NavItem
                        icon={<Bell size={18} />}
                        label="Notifications"
                        active={activeMenu === 'settings'}
                        onClick={() => setActiveMenu('settings')}
                    />
                    <NavItem
                        icon={<Settings size={18} />}
                        label="Settings"
                        active={activeMenu === 'settings'}
                        onClick={() => setActiveMenu('settings')}
                    />
                </nav>

                <div className="px-4 mt-auto">
                    <div className="p-4 rounded-2xl bg-brand-primary/5 border border-brand-primary/10">
                        <p className="text-xs font-bold mb-1">Scale your plan</p>
                        <p className="text-[10px] opacity-60 mb-4">Unlimited members and projects await.</p>
                        <Button size="sm" className="w-full text-xs font-bold h-8">
                            Upgrade Pro
                        </Button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-slate-50">
                <header className="sticky top-0 z-20 bg-white border-b border-slate-200 px-8 h-16 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <h2 className="font-semibold text-slate-800 capitalize">{activeMenu} Overview</h2>
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded-full uppercase tracking-wider">Live</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                            <Input
                                type="text"
                                placeholder="Search..."
                                className="pl-9 pr-4 py-1.5 bg-slate-100 border-none rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all w-64 h-9"
                            />
                        </div>
                        <Button variant="outline" size="icon" className="w-8 h-8 rounded-lg relative">
                            <Bell size={16} className="text-slate-500" />
                            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-brand-primary rounded-full border-2 border-white" />
                        </Button>
                        <div className="h-8 w-px bg-slate-200 mx-2" />
                        <div className="flex items-center gap-3">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-bold leading-none mb-1 text-slate-900">Alex Rivera</p>
                                <p className="text-[10px] text-slate-400 font-medium">Administrator</p>
                            </div>
                            <Avatar className="w-8 h-8 rounded-lg">
                                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" />
                                <AvatarFallback>AR</AvatarFallback>
                            </Avatar>
                        </div>
                    </div>
                </header>

                <div className="p-8 pb-20">
                    {activeMenu === 'overview' && <OverviewContent />}
                    {activeMenu === 'analytics' && <AnalyticsContent />}
                    {activeMenu === 'customers' && <CustomersContent />}
                    {activeMenu === 'reports' && <ReportsContent />}
                </div>
            </main>
        </div>
    );
}
