import { prefersStill } from './swing';

/** Merobek lembar teratas nota. Bila WhatsApp menutupi layar, robeknya menunggu pengunjung kembali. */
export function tearOff(sheet, onTorn) {
  const tear = () => {
    if (!prefersStill() && sheet.isConnected) {
      const ghost = sheet.cloneNode(true);
      ghost.classList.add('nota-ghost');
      ghost.inert = true;
      for (const element of ghost.querySelectorAll('[id]')) element.removeAttribute('id');
      const typed = sheet.querySelectorAll('input, textarea');
      ghost.querySelectorAll('input, textarea').forEach((field, index) => {
        field.value = typed[index].value;
      });
      sheet.parentElement.append(ghost);
      ghost.animate(
        [
          { transform: 'none', transformOrigin: '100% 0' },
          { transform: 'rotate(5deg) translateY(2%)', transformOrigin: '100% 0', offset: 0.3 },
          { transform: 'translate(-24%, -125%) rotate(-19deg)', transformOrigin: '100% 0' },
        ],
        { duration: 820, easing: 'cubic-bezier(0.5, 0, 0.6, 1)' },
      ).onfinish = () => ghost.remove();
    }
    onTorn();
  };

  window.setTimeout(() => {
    if (document.visibilityState === 'visible') tear();
    else document.addEventListener('visibilitychange', tear, { once: true });
  }, 350);
}
