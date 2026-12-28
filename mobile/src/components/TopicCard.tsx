import { Pressable, StyleSheet, Text } from 'react-native';
import type { Topic } from '../topics/api';
import { colors, radius, spacing, type } from '../theme';

export function TopicCard({ topic, onPress }: { topic: Topic; onPress: () => void }) {
  const description = topic.available ? topic.description : 'Coming soon';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${topic.name}. ${description}`}
      accessibilityState={{ disabled: !topic.available }}
      disabled={!topic.available}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        !topic.available && styles.unavailable,
        pressed && styles.pressed,
      ]}>
      <Text style={type.button}>{topic.name}</Text>
      <Text style={type.body}>{description}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 76,
    justifyContent: 'center',
    padding: spacing.md,
    borderWidth: 2,
    borderRadius: radius,
    borderColor: colors.ink,
    backgroundColor: colors.surface,
  },
  unavailable: { borderStyle: 'dashed', backgroundColor: 'transparent' },
  pressed: { opacity: 0.5 },
});
