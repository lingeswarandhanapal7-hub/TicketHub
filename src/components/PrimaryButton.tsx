// src/components/PrimaryButton.tsx
import React, { useRef } from 'react';
import {
  TouchableOpacity,
  Animated,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Spacing, Radius, FontSize, FontWeight, LetterSpacing } from '../theme';
import { useTheme } from '../hooks/useTheme';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  gradient?: [string, string];
  compact?: boolean;
  style?: ViewStyle;
}

// REDESIGNED
export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  label,
  onPress,
  loading = false,
  disabled = false,
  gradient,
  compact = false,
  style,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;
  const { Colors } = useTheme();
  const styles = getStyles(Colors);

  const handlePressIn = () => {
    if (disabled || loading) return;
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 0.97,
        duration: 16,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0.88,
        duration: 16,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    if (disabled || loading) return;
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const renderContent = () => {
    if (loading) {
      return <ActivityIndicator color="#FFFFFF" size="small" />;
    }
    return (
      <Text style={styles.labelText}>
        {label}
      </Text>
    );
  };

  const containerStyles = [
    styles.buttonBase,
    compact ? styles.compactWidth : styles.fullWidth,
    style,
  ];

  if (disabled) {
    return (
      <Animated.View style={[containerStyles, styles.disabledButton, { transform: [{ scale: 1 }] }]}>
        {renderContent()}
      </Animated.View>
    );
  }

  if (gradient) {
    return (
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
        style={compact ? styles.compactWidth : styles.fullWidth}
      >
        <Animated.View
          style={[
            containerStyles,
            {
              transform: [{ scale: scaleAnim }],
              opacity: opacityAnim,
              paddingVertical: 0,
              paddingHorizontal: 0,
            },
          ]}
        >
          <LinearGradient
            colors={gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientContainer}
          >
            {renderContent()}
          </LinearGradient>
        </Animated.View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
      style={compact ? styles.compactWidth : styles.fullWidth}
    >
      <Animated.View
        style={[
          containerStyles,
          styles.accentButton,
          {
            transform: [{ scale: scaleAnim }],
            opacity: opacityAnim,
          },
        ]}
      >
        {renderContent()}
      </Animated.View>
    </TouchableOpacity>
  );
};

const getStyles = (Colors: any) => StyleSheet.create({
  buttonBase: {
    height: 54,
    borderRadius: Radius.button,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  fullWidth: {
    width: '100%',
  },
  compactWidth: {
    alignSelf: 'center',
    paddingHorizontal: 28,
  },
  accentButton: {
    backgroundColor: Colors.accent,
  },
  disabledButton: {
    backgroundColor: Colors.textDisabled,
  },
  gradientContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 28,
  },
  labelText: {
    color: Colors.textOnGradient,
    fontSize: FontSize.body,
    fontWeight: FontWeight.bold,
    letterSpacing: LetterSpacing.wide,
  },
});
