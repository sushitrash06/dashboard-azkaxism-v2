/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Palette, Check } from 'lucide-react';
import { useTheme } from './theme-context';
import type { ThemeColor } from '../types';
import { themes } from '../types';

export default function ThemeSwitcher() {
    const { currentTheme, setTheme } = useTheme();

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <div className="relative group">
                <motion.button
                    id="theme-switcher-toggle"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-colors border border-brand-secondary/20"
                    style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}
                >
                    <Palette size={24} />
                </motion.button>

                <div className="absolute bottom-16 right-0 scale-0 group-hover:scale-100 transition-all origin-bottom-right duration-200">
                    <div className="bg-brand-surface p-3 rounded-2xl shadow-2xl border border-brand-secondary/10 flex flex-col gap-2 min-w-40">
                        <p className="text-[10px] uppercase tracking-widest font-bold opacity-50 px-2 pb-1">Select Theme</p>
                        {(Object.keys(themes) as ThemeColor[]).map((theme) => (
                            <button
                                key={theme}
                                onClick={() => setTheme(theme)}
                                className={`flex items-center justify-between px-3 py-2 rounded-xl transition-all hover:bg-black/5 text-sm capitalize ${currentTheme === theme ? 'font-bold' : ''
                                    }`}
                            >
                                <div className="flex items-center gap-2">
                                    <div
                                        className="w-4 h-4 rounded-full border border-black/10"
                                        style={{ backgroundColor: themes[theme].primary }}
                                    />
                                    {theme}
                                </div>
                                {currentTheme === theme && <Check size={14} className="text-brand-primary" />}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
