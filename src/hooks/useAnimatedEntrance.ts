// src/hooks/useAnimatedEntrance.ts
import { useEffect } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSpring,
  Easing,
} from 'react-native-reanimated';

export function useAnimatedEntrance(delay = 0, direction: 'up' | 'left' | 'scale' = 'up') {
  // ANIMATED — Staggered entrance hooks for opacity, translation and scale
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(direction === 'up' ? 32 : 0);
  const translateX = useSharedValue(direction === 'left' ? 40 : 0);
  const scale = useSharedValue(direction === 'scale' ? 0.85 : 1);

  useEffect(() => {
    // ANIMATED — Configure timings and spring settings on mount
    opacity.value = withDelay(delay, withTiming(1, { duration: 400, easing: Easing.out(Easing.cubic) }));
    if (direction === 'up') {
      translateY.value = withDelay(delay, withSpring(0, { damping: 18, stiffness: 120 }));
    } else if (direction === 'left') {
      translateX.value = withDelay(delay, withSpring(0, { damping: 18, stiffness: 120 }));
    } else if (direction === 'scale') {
      scale.value = withDelay(delay, withSpring(1, { damping: 14, stiffness: 100 }));
    }
  }, [delay, direction, opacity, translateX, translateY, scale]);

  // ANIMATED — Return computed animation style mapping properties to driver values
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateY: translateY.value },
      { translateX: translateX.value },
      { scale: scale.value },
    ],
  }));

  return animatedStyle;
}
export default useAnimatedEntrance;
