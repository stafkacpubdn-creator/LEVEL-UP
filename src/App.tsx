/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { DemoBanner } from './components/DemoBanner';
import { AdminPortalView } from './features/admin/AdminPortalView';
import { AuthView } from './features/auth/AuthView';
import { FacilitatorPortalView } from './features/facilitator/FacilitatorPortalView';
import { PlayerWorldView } from './features/player/PlayerWorldView';
import type { DemoSession, UserRole } from './types/levelup';

export default function App() {
  const [session, setSession] = useState<DemoSession | null>(null);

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
            ? 'Pemain Demo'
            : role === 'FACILITATOR'
              ? 'Fasilitator Demo'
              : 'Admin Demo',
      };
    });
  };

  const handleLogout = () => {
    setSession(null);
  };

  if (!session) {
    return <AuthView onEnterDemo={handleEnterDemo} />;
  }

  return (
    <div className="min-h-screen bg-[#070D1A] text-slate-100">
      <DemoBanner
        session={session}
        onSwitchRole={handleSwitchRole}
        onLogout={handleLogout}
      />

      {session.role === 'PLAYER' && <PlayerWorldView session={session} />}
      {session.role === 'FACILITATOR' && <FacilitatorPortalView session={session} />}
      {session.role === 'ADMIN' && <AdminPortalView session={session} />}
    </div>
  );
}
