/* The shape the whole design is built on. Used by the screens and by the PDF */
export const petal = (l, w = l * 0.5) => `M0 0C${w * 0.95} ${-l * 0.3} ${w * 1.1} ${-l} 0 ${-l}C${-w * 1.1} ${-l} ${-w * 0.95} ${-l * 0.3} 0 0Z`;
