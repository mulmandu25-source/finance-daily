import { PropsWithChildren } from 'react';

export function Prose({ children }: PropsWithChildren) {
  return <div className="prose prose-zinc max-w-none">{children}</div>;
}

