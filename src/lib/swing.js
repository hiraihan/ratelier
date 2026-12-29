import { useEffect, useState } from 'react';

/** Semua yang tergantung berbagi satu putaran animasi, yang berhenti sendiri saat semuanya diam. */
const bodies = new Set();
let frame = 0;
let last = 0;

const STEP = 1 / 120;

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Satu langkah bandul teredam. Mengembalikan false bila sudah diam. */
export function stepSwing(body, dt) {
  body.speed += (-body.pull * body.angle - body.drag * body.speed) * dt;
  body.angle += body.speed * dt;
  if (Math.abs(body.angle) > body.max) {
    body.angle = Math.sign(body.angle) * body.max;
    body.speed *= -0.3;
  }
  if (Math.abs(body.angle) < 0.03 && Math.abs(body.speed) < 0.3) {
    body.angle = 0;
    body.speed = 0;
    return false;
  }
  return true;
}

function tick(now) {
  let left = Math.min((now - last) / 1000, 0.05);
  last = now;
  let moving = false;
  while (left > 0) {
    moving = false;
    for (const body of bodies) {
      if (body.awake) {
        body.awake = stepSwing(body, Math.min(left, STEP));
        moving = moving || body.awake;
      }
    }
    left -= STEP;
  }
  for (const body of bodies) {
    if (body.element) body.element.style.rotate = body.angle ? `${body.angle.toFixed(2)}deg` : '';
  }
  frame = moving ? requestAnimationFrame(tick) : 0;
}

/** Bandul untuk satu elemen. `kick(kecepatan)` menyenggolnya, dalam derajat per detik. */
export function createSwing({ pull = 58, drag = 2.4, max = 16 } = {}) {
  const body = { element: null, angle: 0, speed: 0, awake: false, pull, drag, max };
  return {
    attach(element) {
      body.element = element;
      bodies.add(body);
      return () => {
        bodies.delete(body);
        body.element = null;
      };
    },
    kick(speed) {
      if (prefersStill()) return;
      body.speed = Math.max(-160, Math.min(160, body.speed + speed));
      body.awake = true;
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    },
  };
}

/** Membuat elemen berayun dari titik gantungnya (atur `transform-origin` di CSS). */
export function useSwing(ref, options) {
  const [swing] = useState(() => createSwing(options));
  useEffect(() => swing.attach(ref.current), [swing, ref]);
  return swing;
}

/** Menyenggol sekali saat elemen pertama kali terlihat, seperti baru digantung. */
export function useHangIn(ref, swing, speed, delay = 0) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = window.setTimeout(() => swing.kick(speed), delay);
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [ref, swing, speed, delay]);
}
