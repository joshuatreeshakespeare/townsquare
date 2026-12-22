export const wrapIndex = (index, step, length) => ((index + step) % length + length) % length;
