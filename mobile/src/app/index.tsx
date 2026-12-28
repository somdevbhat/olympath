import { router } from 'expo-router';
import { Text } from 'react-native';
import { Button } from '../components/Button';
import { Screen } from '../components/Screen';
import { type } from '../theme';

export default function Welcome() {
  return (
    <Screen>
      <Text accessibilityRole="header" style={type.title}>
        Puzzle it out.
      </Text>
      <Text style={type.body}>Sign in to get your next question.</Text>
      <Button label="Sign in" onPress={() => router.push('/sign-in')} />
    </Screen>
  );
}
