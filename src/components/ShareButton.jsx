import { useEffect, useState } from 'react';

/** Membagikan tautan contoh: lembar bagikan di HP, papan klip di tempat lain. */
export default function ShareButton({ link, className, children }) {
  const [result, setResult] = useState('');

  useEffect(() => {
    if (!result) return undefined;
    const timer = window.setTimeout(() => setResult(''), 3200);
    return () => window.clearTimeout(timer);
  }, [result]);

  const share = async () => {
    try {
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        await navigator.share({ title: 'Contoh halaman dari Ratelier', url: link });
        return;
      }
      await navigator.clipboard.writeText(link);
      setResult('Tautan disalin');
    } catch (error) {
      if (error.name === 'AbortError') return;
      window.history.replaceState(null, '', link);
      setResult('Salin dari bilah alamat');
    }
  };

  return (
    <button type="button" className={className} onClick={share}>
      <span role="status">{result || children}</span>
    </button>
  );
}
