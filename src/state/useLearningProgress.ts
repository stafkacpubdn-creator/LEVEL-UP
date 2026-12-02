import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react';
import { createLocalStore, normalizeProgress, type ProgressStore } from '../storage/progressStore';
import type { LearningProgress } from '../types/learning';
import { progressReducer, type ProgressAction } from './progressReducer';

export function useLearningProgress(store?: ProgressStore) {
  const storeRef = useRef<ProgressStore>(store ?? createLocalStore());
  const [progress, dispatch] = useReducer(progressReducer, undefined, () => storeRef.current.load());

  useEffect(() => {
    storeRef.current.save(progress);
  }, [progress]);

  const send = useCallback((a: ProgressAction) => dispatch(a), []);

  const exportJson = useCallback(() => JSON.stringify(progress, null, 2), [progress]);

  const importJson = useCallback((text: string): boolean => {
    try {
      const parsed = JSON.parse(text) as unknown;
      if (!parsed || typeof parsed !== 'object' || (parsed as { version?: number }).version !== 1) return false;
      dispatch({ type: 'import', progress: normalizeProgress(parsed) });
      return true;
    } catch {
      return false;
    }
  }, []);

  return useMemo(() => ({ progress, send, exportJson, importJson }), [progress, send, exportJson, importJson]);
}

export type LearningApi = ReturnType<typeof useLearningProgress>;
export type { LearningProgress };
