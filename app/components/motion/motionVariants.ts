import type { Variants } from 'framer-motion';
import { motionTokens } from './motionTokens';

export const motionVariants = {
  fade: {
    hidden: { opacity: 0, y: motionTokens.distance.small },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: motionTokens.duration.normal,
        ease: motionTokens.ease.standard,
      },
    },
  },
  softRise: {
    hidden: { opacity: 0, y: motionTokens.distance.medium },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: motionTokens.duration.normal,
        ease: motionTokens.ease.standard,
      },
    },
  },
  fromLeft: {
    hidden: { opacity: 0, x: -motionTokens.distance.medium },
    show: {
      opacity: 1,
      x: 0,
      transition: {
        duration: motionTokens.duration.normal,
        ease: motionTokens.ease.standard,
      },
    },
  },
  fromRight: {
    hidden: { opacity: 0, x: motionTokens.distance.medium },
    show: {
      opacity: 1,
      x: 0,
      transition: {
        duration: motionTokens.duration.normal,
        ease: motionTokens.ease.standard,
      },
    },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.98 },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: motionTokens.duration.slow,
        ease: motionTokens.ease.standard,
      },
    },
  },
} satisfies Record<string, Variants>;

export const hoverMotion = {
  button: {
    y: motionTokens.hover.lift,
    scale: 1.01,
    transition: {
      duration: motionTokens.duration.fast,
      ease: motionTokens.ease.standard,
    },
  },
  card: {
    y: motionTokens.hover.lift,
    transition: {
      duration: motionTokens.duration.fast,
      ease: motionTokens.ease.standard,
    },
  },
  icon: {
    y: motionTokens.hover.lift,
    scale: motionTokens.hover.iconScale,
    transition: {
      duration: motionTokens.duration.fast,
      ease: motionTokens.ease.standard,
    },
  },
} as const;

export const transitionPresets = {
  entry: {
    duration: motionTokens.duration.normal,
    ease: motionTokens.ease.standard,
  },
  hover: {
    duration: motionTokens.duration.fast,
    ease: motionTokens.ease.standard,
  },
  heroFloat: {
    duration: motionTokens.duration.hero,
    ease: 'easeInOut',
    repeat: Infinity,
  },
} as const;
