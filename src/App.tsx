/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { DemoBanner } from './components/DemoBanner';
import { AdminPortalView } from './features/admin/AdminPortalView';
import { AuthView } from './features/auth/AuthView';
import { FacilitatorPortalView } from './features/facilitator/FacilitatorPortalView';
import { PlayerWorldView } from './features/player/PlayerWorldView';
import type { DemoSession, UserRole } from './types/levelup';

function resolveInitialPortalSession(): DemoSession | null {
  if (typeof window === 'undefined') return null;

  const params = new URLSearchParams(window.location.search);
  const portal = params.get('portal')?.toLowerCase();

  if (portal === 'pendamping' || portal === 'facilitator') {
    return {
      role: 'FACILITATOR',
      displayName: 'Pendamping LEVEL UP',
      email: 'pendamping@levelup.macan',
      isDemo: true,
    };
  }

  if (portal === 'admin' || portal === 'administrator') {
    return {
      role: 'ADMIN',
      displayName: 'Administrator LEVEL UP',
      email: 'admin@levelup.macan',
      isDemo: true,
    };
  }

  return null;
}

export default function App() {
  const [session, setSession] = useState<DemoSession | null>(() =>
    resolveInitialPortalSession(),
  );

  useEffect(() => {
    const handlePopState = () => {
      const portalSession = resolveInitialPortalSession();
      if (portalSession) {
        setSession(portalSession);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleEnterDemo = (nextSession: DemoSession) => {
    setSession(nextSession);
  };

  const handleSwitchRole = (role: UserRole) => {
    setSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        role,
        displayName:
          role === 'PLAYER'
            ? 'Peserta LEVEL UP'
            : role === 'FACILITATOR'
              ? 'Pendamping LEVEL UP'
              : 'Administrator LEVEL UP',
      };
    });
  };

  const handleLogout = () => {
    if (typeof window !== 'undefined' && window.location.search.includes('portal=')) {
      const url = new URL(window.location.href);
      url.searchParams.delete('portal');
      window.history.replaceState({}, '', url.toString());
    }
    setSession(null);
  };

  if (!session) {
    return <AuthView onEnterDemo={handleEnterDemo} />;
  }

  return (
    <div className="min-h-screen bg-[#070D1A] text-slate-100">
      {session.role !== 'PLAYER' && (
        <DemoBanner
          session={session}
          onSwitchRole={handleSwitchRole}
          onLogout={handleLogout}
        />
      )}

      {session.role === 'PLAYER' && (
        <PlayerWorldView session={session} onLogout={handleLogout} />
      )}
      {session.role === 'FACILITATOR' && (
        <FacilitatorPortalView session={session} />
      )}
      {session.role === 'ADMIN' && <AdminPortalView session={session} />}
    </div>
  );
}