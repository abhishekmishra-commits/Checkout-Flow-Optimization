import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useGetFlag, useVWOClient } from 'vwo-fme-react-sdk';
import {
  evaluateFlag,
  generateUserId,
  logGeneratedUserId,
  logSdkInitialized,
  VWO_FEATURE_FLAG_KEY,
} from '../services/vwo';
import type { ResolvedCheckoutConfig, SdkStatus, VwoCheckoutVariables } from '../types/vwo';

interface CheckoutConfigContextValue {
  isReady: boolean;
  isEnabled: boolean;
  variationName: string;
  variables: VwoCheckoutVariables;
  rawVariables: Record<string, unknown>;
  config: ResolvedCheckoutConfig;
  userId: string;
  sdkStatus: SdkStatus;
  generateNewUser: () => void;
}

const CheckoutConfigContext = createContext<CheckoutConfigContextValue | null>(null);

interface CheckoutConfigProviderProps {
  children: ReactNode;
  userId: string;
  onUserIdChange: (userId: string) => void;
}

export function CheckoutConfigProvider({
  children,
  userId,
  onUserIdChange,
}: CheckoutConfigProviderProps) {
  const [sdkStatus, setSdkStatus] = useState<SdkStatus>('initializing');

  const { isReady: clientReady } = useVWOClient();
  const { flag, isReady: flagReady } = useGetFlag(VWO_FEATURE_FLAG_KEY);

  useEffect(() => {
    if (clientReady) {
      logSdkInitialized();
      setSdkStatus('ready');
    }
  }, [clientReady]);

  const evaluation = useMemo(
    () => evaluateFlag(flag, flagReady && clientReady, sdkStatus),
    [flag, flagReady, clientReady, sdkStatus],
  );

  const generateNewUser = useCallback(() => {
    const newId = generateUserId();
    logGeneratedUserId(newId);
    onUserIdChange(newId);
  }, [onUserIdChange]);

  const value = useMemo(
    () => ({
      isReady: flagReady && clientReady,
      isEnabled: evaluation.isEnabled,
      variationName: evaluation.variationName,
      variables: evaluation.variables,
      rawVariables: evaluation.rawVariables,
      config: evaluation.config,
      userId,
      sdkStatus,
      generateNewUser,
    }),
    [flagReady, clientReady, evaluation, userId, sdkStatus, generateNewUser],
  );

  return (
    <CheckoutConfigContext.Provider value={value}>{children}</CheckoutConfigContext.Provider>
  );
}

export function useCheckoutConfig(): CheckoutConfigContextValue {
  const context = useContext(CheckoutConfigContext);
  if (!context) {
    throw new Error('useCheckoutConfig must be used within a CheckoutConfigProvider');
  }
  return context;
}
