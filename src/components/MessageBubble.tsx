import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { StyleSheet, Text, View } from 'react-native';

import { palette } from '@/features/theme';
import { Message } from '@/features/types';
import { nowTime } from '@/features/utils';

export function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';

  return (
    <View style={[styles.row, isUser && styles.rowUser]}>
      {!isUser && <AssistantDot />}
      <View style={[styles.bubble, isUser ? styles.userBubble : styles.assistantBubble]}>
        <Text style={[styles.text, isUser && styles.userText]}>{message.text}</Text>
        <Text style={[styles.time, isUser && styles.userTime]}>{nowTime(message.createdAt)}</Text>
      </View>
    </View>
  );
}

export function TypingBubble() {
  return (
    <View style={styles.row}>
      <AssistantDot />
      <View style={[styles.bubble, styles.assistantBubble, styles.typingBubble]}>
        {[0, 1, 2].map((dot) => (
          <View key={dot} style={styles.typingDot} />
        ))}
      </View>
    </View>
  );
}

function AssistantDot() {
  return (
    <View style={styles.assistantDot}>
      <MaterialIcons name="auto-awesome" size={14} color={palette.blue} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 12,
    gap: 8,
  },
  rowUser: {
    justifyContent: 'flex-end',
  },
  assistantDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.blueSoft,
  },
  bubble: {
    maxWidth: '78%',
    borderRadius: 22,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },
  assistantBubble: {
    backgroundColor: palette.surface,
    borderBottomLeftRadius: 8,
    borderWidth: 1,
    borderColor: palette.border,
  },
  userBubble: {
    backgroundColor: palette.blue,
    borderBottomRightRadius: 8,
  },
  text: {
    fontSize: 15,
    lineHeight: 21,
    color: palette.text,
  },
  userText: {
    color: '#FFFFFF',
  },
  time: {
    marginTop: 4,
    fontSize: 10,
    color: palette.tertiary,
  },
  userTime: {
    color: '#DDEAFF',
  },
  typingBubble: {
    flexDirection: 'row',
    gap: 5,
    paddingVertical: 15,
  },
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: palette.tertiary,
  },
});
