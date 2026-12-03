import { useEffect } from 'react';

const BASE = "Rock 'n' Roll Pies";

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} | Berlin Pie Kitchen`;
  }, [title]);
}
