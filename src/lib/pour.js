import { prefersStill } from './swing';

let finishCurrent = null;

/** Menuangkan cat dari atas `frame`. `onCover` dipanggil saat seluruh permukaannya tertutup. */
export function pour(frame, color, onCover) {
  finishCurrent?.();
  if (prefersStill()) {
    onCover();
    return;
  }

  const layer = document.createElement('div');
  layer.className = 'pour';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML =
    '<svg viewBox="0 0 100 130" preserveAspectRatio="none"><path d="M0 4c12-5 20 3 34 1s22-6 36-2 18 3 30-1v106c-3 0-3 9-6 9s-3-7-7-7-3 19-8 19-3-16-8-16-3 8-7 8-3-11-8-11-4 20-9 20-3-15-8-15-3 6-7 6-4-12-8-12-3 17-8 17-3-14-7-14-2 5-5 5-2-6-4-6z"/></svg>';
  const sheet = layer.firstElementChild;
  sheet.style.fill = color;
  frame.append(layer);

  let covered = false;
  const cover = () => {
    if (!covered) onCover();
    covered = true;
  };
  const finish = () => {
    cover();
    layer.remove();
    finishCurrent = null;
  };
  finishCurrent = finish;

  const fall = sheet.animate([{ transform: 'translateY(-100%)' }, { transform: 'translateY(-5%)' }], {
    duration: 380,
    easing: 'cubic-bezier(0.5, 0, 0.75, 0.6)',
    fill: 'forwards',
  });
  fall.onfinish = () => {
    cover();
    sheet.animate([{ transform: 'translateY(-5%)' }, { transform: 'translateY(78%)' }], {
      duration: 460,
      easing: 'cubic-bezier(0.3, 0.3, 0.3, 1)',
      fill: 'forwards',
    }).onfinish = finish;
  };
}
