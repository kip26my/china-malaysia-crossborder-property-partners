import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { zh } from '@/config/locales/zh';
import { en } from '@/config/locales/en';

export type Locale = 'zh' | 'en';

export type Dictionary = typeof zh;

const STORAGE_KEY = 'makers-locale';

type DeepKey<T> = T extends Record<string, unknown>
  ? {
      [K in keyof T]-?: K extends string
        ? T[K] extends Record<string, unknown>
          ? `${K}.${DeepKey<T[K]>}` | K
          : K
        : never;
    }[keyof T]
  : never;

type ValueAtPath<T, K extends string> = K extends `${infer H}.${infer R}`
  ? H extends keyof T
    ? ValueAtPath<T[H], R>
    : never
  : K extends keyof T
    ? T[K]
    : never;

const dictionaries: Record<Locale, Dictionary> = { zh, en };

function resolveValue(source: unknown, key: string): unknown {
  return key.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object' && part in acc) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, source);
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggle: () => void;
  t: <K extends DeepKey<Dictionary>>(key: K) => ValueAtPath<Dictionary, K>;
}

const defaultContextValue: LanguageContextValue = {
  locale: 'zh',
  setLocale: () => {},
  toggle: () => {},
  t: ((key: string) => resolveValue(zh, key)) as LanguageContextValue['t'],
};

const LanguageContext = createContext<LanguageContextValue>(defaultContextValue);

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>('zh');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === 'zh' || stored === 'en') {
        setLocaleState(stored);
      }
    } catch {
      // ignore storage access errors
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage write errors
    }
  }, []);

  const toggle = useCallback(() => {
    setLocale(locale === 'zh' ? 'en' : 'zh');
  }, [locale, setLocale]);

  const t = useCallback(
    <K extends DeepKey<Dictionary>>(key: K): ValueAtPath<Dictionary, K> =>
      resolveValue(dictionaries[locale], key) as ValueAtPath<Dictionary, K>,
    [locale],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({ locale, setLocale, toggle, t }),
    [locale, setLocale, toggle, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
