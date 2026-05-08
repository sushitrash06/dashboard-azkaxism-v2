/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ThemeProvider } from './components/theme-context';
import LandingPage from './components/landing-page';
import Dashboard from './components/dashboard';
import ThemeSwitcher from './components/theme-switcher';

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');

  return (
    <ThemeProvider>
      <div id="app-root" className="antialiased selection:bg-brand-primary selection:text-white">
        {view === 'landing' ? (
          <LandingPage onDashboardClick={() => setView('dashboard')} />
        ) : (
          <Dashboard onBackToLanding={() => setView('landing')} />
        )}
        <ThemeSwitcher />
      </div>
    </ThemeProvider>
  );
}

