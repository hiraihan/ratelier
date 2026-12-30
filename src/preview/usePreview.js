import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { morph } from '../lib/morph';
import { readSample } from '../lib/share';

/**
 * Membuka dan menutup halaman contoh. Pratinjau punya langkah sendiri di riwayat browser,
 * jadi tombol Kembali di HP menutupnya, bukan meninggalkan situs.
 */
export function usePreview(applyShared) {
  const dialogRef = useRef(null);
  const opener = useRef(null);
  const [open, setOpen] = useState(false);

  const show = useCallback(() => {
    flushSync(() => setOpen(true));
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  const hide = useCallback((shrink) => {
    const close = () => {
      dialogRef.current.close();
      flushSync(() => setOpen(false));
    };
    if (shrink && opener.current) morph(dialogRef.current, opener.current, close);
    else close();
  }, []);

  useEffect(() => {
    // Tautan contoh dari orang lain langsung membuka halamannya.
    const openShared = () => {
      const shared = readSample(window.location.hash);
      if (!shared) return;
      flushSync(() => applyShared(shared));
      if (shared.chosen.length) show();
    };
    const onBack = (event) => {
      if (dialogRef.current.open && !readSample(window.location.hash)) hide(!event.hasUAVisualTransition);
    };
    const timer = window.setTimeout(openShared, 0);
    window.addEventListener('hashchange', openShared);
    window.addEventListener('popstate', onBack);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', openShared);
      window.removeEventListener('popstate', onBack);
    };
  }, [applyShared, show, hide]);

  const openFrom = (frame) => {
    opener.current = frame;
    morph(frame, dialogRef.current, show);
    window.history.pushState({ contoh: true }, '');
  };

  const close = (shrink = true) => {
    if (window.history.state?.contoh && shrink) {
      window.history.back(); // `onBack` yang menutupnya.
      return;
    }
    window.history.replaceState(null, '', window.location.pathname);
    hide(shrink);
  };

  return { dialogRef, open, openFrom, close };
}
