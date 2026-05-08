/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ThemeColor = 'blue' | 'purple' | 'green' | 'nordic' | 'sunset';

export interface ThemeColors {
    primary: string;
    secondary: string;
    accent: string;
    bg: string;
    surface: string;
    text: string;
}

export const themes: Record<ThemeColor, ThemeColors> = {
    blue: {
        primary: '#4f46e5', // Indigo 600
        secondary: '#3730a3', // Indigo 800
        accent: '#818cf8', // Indigo 400
        bg: '#f8fafc', // Slate 50
        surface: '#ffffff',
        text: '#0f172a', // Slate 900
    },
    purple: {
        primary: '#7c3aed',
        secondary: '#5b21b6',
        accent: '#a78bfa',
        bg: '#faf5ff',
        surface: '#ffffff',
        text: '#1e1b4b',
    },
    green: {
        primary: '#059669',
        secondary: '#065f46',
        accent: '#34d399',
        bg: '#f0fdf4',
        surface: '#ffffff',
        text: '#064e3b',
    },
    nordic: {
        primary: '#1e293b', // Slate 800
        secondary: '#334155', // Slate 700
        accent: '#94a3b8', // Slate 400
        bg: '#f1f5f9', // Slate 100
        surface: '#ffffff',
        text: '#0f172a',
    },
    sunset: {
        primary: '#e11d48',
        secondary: '#9f1239',
        accent: '#fb7185',
        bg: '#fff1f2',
        surface: '#ffffff',
        text: '#4c0519',
    },
};
