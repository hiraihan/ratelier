import { prefersStill } from './swing';

const active = new Map();

/** Salinan gambar bagian yang mengambang di atas halaman. */
export function lift(node, rect) {
  const layer = document.createElement('div');
  layer.className = 'flight';
  layer.setAttribute('aria-hidden', 'true');
  layer.append(node.cloneNode(true));
  Object.assign(layer.style, {
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
  });
  document.body.append(layer);
  return layer;
}

/** Menerbangkan gambar dari `from` ke tempat `target`, lalu menampilkan `target`. */
export function fly(id, node, from, target, onLand) {
  active.get(id)?.();
  if (prefersStill()) return;

  const to = target.getBoundingClientRect();
  const layer = lift(node, to);
  target.style.visibility = 'hidden';

  const scale = from.width / to.width;
  const dx = from.left - to.left;
  const dy = from.top - to.top;
  const tilt = Math.sign(dx) * 7;
  const flight = layer.animate(
    [
      { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
      {
        transform: `translate(${dx * 0.42}px, ${dy * 0.42 - 46}px) scale(${(scale + 1) / 2}) rotate(${tilt}deg)`,
        offset: 0.5,
      },
      { transform: 'none' },
    ],
    { duration: 520, easing: 'cubic-bezier(0.35, 0.05, 0.2, 1)' },
  );

  const finish = () => {
    layer.remove();
    target.style.visibility = '';
    active.delete(id);
  };
  active.set(id, () => {
    flight.cancel();
    finish();
  });
  flight.onfinish = () => {
    finish();
    onLand?.();
  };
}
