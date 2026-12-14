import type { ReactNode } from 'react';
import type { UseClipboardApiOptions } from './use-clipboard-api';

export interface ClipboardProviderProps extends UseClipboardApiOptions {
  children?: ReactNode;
}
