export const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
export const lerp = (a, b, t) => a + (b - a) * t
// pin length that is shorter on phones (so mobile users don't scroll forever)
export const pinEnd = (desktop, mobile) => () => (window.innerWidth <= 820 ? mobile : desktop)