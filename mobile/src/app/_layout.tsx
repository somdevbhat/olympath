import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Text } from 'react-native';
import { AuthProvider, useAuth } from '../auth/AuthContext';
import { Button } from '../components/Button';
import { Screen } from '../components/Screen';
import { colors, type } from '../theme';

function RootNavigator() {
  const { state, retry, signOut } = useAuth();

  if (state.status === 'loading') {
    return (
      <Screen>
        <ActivityIndicator accessibilityLabel="Loading" color={colors.ink} size="large" />
      </Screen>
    );
  }
  if (state.status === 'offline') {
    return (
      <Screen>
        <Text style={type.body}>We could not reach the server. Check your connection.</Text>
        <Button label="Try again" onPress={retry} />
        <Button label="Sign out" variant="secondary" onPress={signOut} />
      </Screen>
    );
  }

  const signedIn = state.status === 'signedIn';
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={signedIn}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="sign-in" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <RootNavigator />
    </AuthProvider>
  );
}
