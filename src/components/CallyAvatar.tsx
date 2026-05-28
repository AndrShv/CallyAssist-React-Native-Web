import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { StyleSheet, Text, View } from 'react-native';

import { palette, softShadow } from '@/features/theme';

export function CallyAvatar({ size = 82, showName = false }: { size?: number; showName?: boolean }) {
  return (
    <View style={styles.wrap}>
      <View
        style={[
          styles.avatar,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          },
        ]}>
        <View style={[styles.innerGlow, { borderRadius: size / 2 }]} />
        <MaterialIcons name="auto-awesome" size={Math.round(size * 0.34)} color="#FFFFFF" />
      </View>
      {showName && <Text style={styles.name}>CallyAssist</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.blue,
    overflow: 'hidden',
    ...softShadow,
  },
  innerGlow: {
    position: 'absolute',
    inset: 9,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  name: {
    color: palette.text,
    fontSize: 30,
    fontWeight: '700',
    letterSpacing: 0,
  },
});
