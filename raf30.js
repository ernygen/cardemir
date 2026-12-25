// The background drifts slowly, so 30 frames a second look the same as 60 and cost the visitor half the graphics work.
const native = globalThis.requestAnimationFrame.bind(globalThis), stop = globalThis.cancelAnimationFrame.bind(globalThis);
const live = new Map();
let next = 1, slot = -1, ran = -1;
export function requestAnimationFrame(cb) {
  const id = next++;
  const wait = t => {
    const s = Math.floor(t * 30 / 1000);
    if (s === slot && t !== ran) return void live.set(id, native(wait));
    slot = s; ran = t;
    live.delete(id);
    cb(t);
  };
  live.set(id, native(wait));
  return id;
}
export function cancelAnimationFrame(id) {
  stop(live.get(id));
  live.delete(id);
}
