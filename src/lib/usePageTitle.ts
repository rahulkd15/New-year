import { useEffect } from 'react';

export function usePageTitle(title: string) {
  useEffect(() => {
    const prev = document.title;
    document.title = title ? `${title} · NEWYEARLY` : 'NEWYEARLY — Create Something Special';
    return () => { document.title = prev; };
  }, [title]);
}
