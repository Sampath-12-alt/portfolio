export const motionTokens = {
  duration: {
    fast: 0.2,
    normal: 0.45,
    slow: 0.7,
    hero: 0.9,
  },
  distance: {
    small: 8,
    medium: 16,
    large: 28,
    xlarge: 42,
  },
  stagger: {
    tight: 0.05,
    normal: 0.08,
    relaxed: 0.12,
  },
  ease: {
    standard: [0.22, 1, 0.36, 1],
    emphasized: [0.16, 1, 0.3, 1],
    smooth: [0.4, 0, 0.2, 1],
  },
  hover: {
    lift: -2,
    scale: 1.02,
    cardLift: -4,
    iconScale: 1.05,
  },
} as const;

export const motionEasings = {
  standard: motionTokens.ease.standard,
  emphasized: motionTokens.ease.emphasized,
  smooth: motionTokens.ease.smooth,
};
