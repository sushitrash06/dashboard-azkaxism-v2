/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ThemeColor } from '../types';
import { themes } from '../types';

interface ThemeContextType {
    currentTheme: ThemeColor;
    setTheme: (theme: ThemeColor) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [currentTheme, setCurrentTheme] = useState<ThemeColor>('blue');

    useEffect(() => {
        const themeData = themes[currentTheme];
        const root = document.documentElement;

        root.style.setProperty('--color-primary', themeData.primary);
        root.style.setProperty('--color-secondary', themeData.secondary);
        root.style.setProperty('--color-accent', themeData.accent);
        root.style.setProperty('--color-bg', themeData.bg);
        root.style.setProperty('--color-surface', themeData.surface);
        root.style.setProperty('--color-text', themeData.text);
    }, [currentTheme]);

    return (
        <ThemeContext.Provider value={{ currentTheme, setTheme: setCurrentTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
