import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

export function GeminiBackdrop() {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 2600,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 2600,
          useNativeDriver: true,
        }),
      ])
    );

    loop.start();
    return () => loop.stop();
  }, [pulse]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Animated.View
        style={[
          styles.blurCircle,
          styles.blurBlue,
          {
            opacity: pulse.interpolate({
              inputRange: [0, 1],
              outputRange: [0.26, 0.46],
            }),
            transform: [
              {
                scale: pulse.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 1.08],
                }),
              },
            ],
          },
        ]}
      />
      <View style={[styles.blurCircle, styles.blurGreen]} />
      <View style={[styles.blurCircle, styles.blurPink]} />
    </View>
  );
}

const styles = StyleSheet.create({
  blurCircle: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
  },
  blurBlue: {
    top: -96,
    right: -86,
    backgroundColor: '#D6E6FF',
  },
  blurGreen: {
    bottom: 90,
    left: -120,
    backgroundColor: '#DFF3EA',
    opacity: 0.44,
  },
  blurPink: {
    bottom: -120,
    right: -80,
    backgroundColor: '#F1E5FF',
    opacity: 0.34,
  },
});
