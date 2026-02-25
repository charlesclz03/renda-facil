import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase/client';

interface NIFValidationResult {
  valid: boolean;
  name?: string | null;
  type?: string;
  error?: string;
  checksumOnly?: boolean;
  source?: 'api' | 'checksum';
}

interface IBANValidationResult {
  valid: boolean;
  iban?: string;
  bankData?: {
    bankCode?: string;
    bankName?: string;
    bic?: string;
  } | null;
  error?: string;
  checksumOnly?: boolean;
}

interface ValidationState<T> {
  loading: boolean;
  result: T | null;
}

/**
 * Hook for validating Portuguese NIF (Tax Identification Number)
 */
export function useNIFValidation() {
  const [state, setState] = useState<ValidationState<NIFValidationResult>>({
    loading: false,
    result: null,
  });

  const validate = useCallback(async (nif: string) => {
    if (!nif || nif.length !== 9) {
      setState({
        loading: false,
        result: { valid: false, error: 'NIF must be 9 digits' },
      });
      return { valid: false, error: 'NIF must be 9 digits' };
    }

    setState({ loading: true, result: null });

    try {
      const { data, error } = await supabase.functions.invoke('validate-nif', {
        body: { nif: nif.replace(/\s/g, '') },
      });

      if (error) throw error;

      setState({ loading: false, result: data });
      return data as NIFValidationResult;
    } catch (error) {
      console.error('NIF validation error:', error);
      const errorResult = {
        valid: false,
        error: 'Validation service unavailable',
      };
      setState({ loading: false, result: errorResult });
      return errorResult;
    }
  }, []);

  const reset = useCallback(() => {
    setState({ loading: false, result: null });
  }, []);

  return {
    validate,
    reset,
    loading: state.loading,
    result: state.result,
    isValid: state.result?.valid === true,
    isInvalid: state.result?.valid === false,
  };
}

/**
 * Hook for validating IBAN (International Bank Account Number)
 */
export function useIBANValidation() {
  const [state, setState] = useState<ValidationState<IBANValidationResult>>({
    loading: false,
    result: null,
  });

  const validate = useCallback(async (iban: string) => {
    const cleanIban = iban.replace(/\s/g, '').toUpperCase();

    if (!cleanIban || cleanIban.length < 15) {
      setState({
        loading: false,
        result: { valid: false, error: 'IBAN too short' },
      });
      return { valid: false, error: 'IBAN too short' };
    }

    setState({ loading: true, result: null });

    try {
      const { data, error } = await supabase.functions.invoke('validate-iban', {
        body: { iban: cleanIban },
      });

      if (error) throw error;

      setState({ loading: false, result: data });
      return data as IBANValidationResult;
    } catch (error) {
      console.error('IBAN validation error:', error);
      const errorResult = {
        valid: false,
        error: 'Validation service unavailable',
      };
      setState({ loading: false, result: errorResult });
      return errorResult;
    }
  }, []);

  const reset = useCallback(() => {
    setState({ loading: false, result: null });
  }, []);

  return {
    validate,
    reset,
    loading: state.loading,
    result: state.result,
    isValid: state.result?.valid === true,
    isInvalid: state.result?.valid === false,
    bankName: state.result?.bankData?.bankName,
    bic: state.result?.bankData?.bic,
  };
}
