import { useColorScheme } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { lightColors, darkColors } from '../theme/colors';
import { lightColorsIndex, darkColorsIndex } from '../theme/index';

export function useTheme() {
  const mode = useSelector((state: RootState) => state.theme.mode);
  const systemScheme = useColorScheme();
  
  const activeMode = mode === 'system' ? (systemScheme || 'light') : mode;
  const isDark = activeMode === 'dark';
  
  const activeColors = isDark ? darkColors : lightColors;
  const activeColorsIndex = isDark ? darkColorsIndex : lightColorsIndex;
  
  return {
    mode,
    activeMode,
    isDark,
    colors: activeColors,
    Colors: activeColorsIndex,
  };
}
