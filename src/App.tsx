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
import { WelcomeVideoStage } from './features/welcome/WelcomeVideoStage';
import { OpeningVideoStage } from './features/welcome/OpeningVideoStage';
import { AvatarSelection } from './features/onboarding/AvatarSelection';
import type { DemoSession, UserRole, PlayerIdentity } from './types/levelup';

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

type OnboardingStep = 'opening-video' | 'avatar-selection' | 'welcome-video' | 'done';

export default function App() {
  const [session, setSession] = useState<DemoSession | null>(() =>
    resolveInitialPortalSession(),
  );
  const [onboardingStep, setOnboardingStep] = useState<OnboardingStep>('opening-video');
  const [playerIdentity, setPlayerIdentity] = useState<PlayerIdentity | null>(null);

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
    // Start onboarding for players
    if (nextSession.role === 'PLAYER') {
      setOnboardingStep('opening-video');
      setPlayerIdentity(null);
    }
  };

  const handleOpeningVideoComplete = () => {
    setOnboardingStep('avatar-selection');
  };

  const handleAvatarSelectionComplete = (selection: {
    archetypeId: string;
    gender?: PlayerIdentity['presentation'];
    presentation?: PlayerIdentity['presentation'];
  }) => {
    // AvatarSelection reports `gender`; the welcome video expects `presentation`.
    setPlayerIdentity({
      archetypeId: selection.archetypeId as PlayerIdentity['archetypeId'],
      presentation: selection.presentation ?? selection.gender ?? 'male',
    });
    setOnboardingStep('welcome-video');
  };

  const handleWelcomeVideoComplete = () => {
    setOnboardingStep('done');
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
    // Reset onboarding when switching to player
    if (role === 'PLAYER') {
      setOnboardingStep('welcome-video');
      setPlayerIdentity(null);
    }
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

      {session.role === 'PLAYER' && onboardingStep === 'opening-video' && (
        <OpeningVideoStage onComplete={handleOpeningVideoComplete} />
      )}

      {session.role === 'PLAYER' && onboardingStep === 'welcome-video' && (
        <WelcomeVideoStage
          identity={playerIdentity ?? { archetypeId: 'explorer', presentation: 'male' }}
          nickname="Peserta"
          onContinue={handleWelcomeVideoComplete}
        />
      )}

      {session.role === 'PLAYER' && onboardingStep === 'avatar-selection' && (
        <AvatarSelection onComplete={handleAvatarSelectionComplete} />
      )}

      {session.role === 'PLAYER' && onboardingStep === 'done' && <PlayerWorldView session={session} />}
      {session.role === 'FACILITATOR' && (
        <FacilitatorPortalView session={session} />
      )}
      {session.role === 'ADMIN' && <AdminPortalView session={session} />}
    </div>
  );
}