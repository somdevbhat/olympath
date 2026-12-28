import { router } from 'expo-router';
import { Text } from 'react-native';
import { Button } from '../components/Button';
import { Screen } from '../components/Screen';
import { type } from '../theme';

// Placeholder: the sign-in form is story FE-2.
export default function SignIn() {
  return (
    <Screen>
      <Text accessibilityRole="header" style={type.title}>
        Sign in
      </Text>
      <Button label="Go back" variant="secondary" onPress={() => router.back()} />
    </Screen>
  );
}
