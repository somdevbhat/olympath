import { Text } from 'react-native';
import { useAuth } from '../../auth/AuthContext';
import { Button } from '../../components/Button';
import { Screen } from '../../components/Screen';
import { type } from '../../theme';

// Placeholder: the topic list is story FE-4.
export default function Topics() {
  const { state, signOut } = useAuth();
  if (state.status !== 'signedIn') return null;

  return (
    <Screen>
      <Text accessibilityRole="header" style={type.title}>
        Hi {state.user.name}, what shall we solve?
      </Text>
      <Text style={type.body}>Class {state.user.grade}. Topics are coming next.</Text>
      <Button label="Sign out" variant="secondary" onPress={signOut} />
    </Screen>
  );
}
