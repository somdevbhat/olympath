import { router, useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import { Button } from '../../../components/Button';
import { Screen } from '../../../components/Screen';
import { type } from '../../../theme';

// Placeholder: loading and showing the question is story FE-5.
export default function Question() {
  const { topicId } = useLocalSearchParams<{ topicId: string }>();
  return (
    <Screen>
      <Text accessibilityRole="header" style={type.title}>
        Question
      </Text>
      <Text style={type.body}>Topic: {topicId}</Text>
      <Button label="Choose another topic" variant="secondary" onPress={() => router.back()} />
    </Screen>
  );
}
