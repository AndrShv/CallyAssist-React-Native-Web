import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette } from '@/features/theme';
import { CircleButton } from './FormControls';

export function ScreenHeader({
  kicker,
  title,
  leftIcon,
  onLeftPress,
  right,
}: {
  kicker?: string;
  title: string;
  leftIcon: React.ComponentProps<typeof CircleButton>['icon'];
  onLeftPress: () => void;
  right: React.ReactNode;
}) {
  return (
    <View style={styles.topBar}>
      <CircleButton icon={leftIcon} onPress={onLeftPress} />
      <View style={styles.titleWrap}>
        {!!kicker && <Text style={styles.kicker}>{kicker}</Text>}
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
      </View>
      {right}
    </View>
  );
}

export function UserAvatar({ name, onPress }: { name: string; onPress: () => void }) {
  return (
    <Pressable style={styles.avatarButton} onPress={onPress}>
      <Text style={styles.avatarText}>{name[0]?.toUpperCase() ?? 'A'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  topBar: {
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  titleWrap: {
    flex: 1,
    alignItems: 'center',
  },
  kicker: {
    fontSize: 11,
    color: palette.tertiary,
    fontWeight: '600',
  },
  title: {
    maxWidth: '92%',
    fontSize: 17,
    color: palette.text,
    fontWeight: '700',
  },
  avatarButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.blue,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
