// Motion + layout tokens. Colours / fonts live in index.css (:root, @theme).
export const EASE = [0.22, 1, 0.36, 1] as const; // primary "expo-out" curve
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const; // wipes / transitions

export const DUR = { fast: 0.5, base: 0.7, slow: 0.9, wipe: 0.55 } as const;
export const STAGGER = { words: 0.045, children: 0.1 } as const;
export const VIEWPORT = { once: true, margin: '-10% 0px -10% 0px' } as const;

export const SPRING = {
  soft: { stiffness: 220, damping: 24, mass: 0.4 },
  magnetic: { stiffness: 300, damping: 20, mass: 0.3 },
  cursor: { stiffness: 650, damping: 42, mass: 0.35 },
} as const;

export const BREAKPOINTS = { lg: '(min-width: 1024px)', finePointer: '(hover: hover) and (pointer: fine)' } as const;

// Add your file as public/resume.pdf (e.g. Fhilia_Wijaya_Resume.pdf renamed, or change this path).
export const RESUME_PATH = '/resume.pdf';
