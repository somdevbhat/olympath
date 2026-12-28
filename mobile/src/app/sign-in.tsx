import { useState } from 'react';
import { Text } from 'react-native';
import { ApiError } from '../api/client';
import { useAuth } from '../auth/AuthContext';
import { Button } from '../components/Button';
import { Screen } from '../components/Screen';
import { TextField } from '../components/TextField';
import { type } from '../theme';

function messageFor(error: unknown) {
  if (error instanceof ApiError) {
    // One message, so it never reveals which field was wrong.
    if (error.status === 401) return 'That username or password is not right.';
    if (error.status === 429) return 'Too many tries. Wait a little, then try again.';
    if (error.kind === 'network' || error.kind === 'timeout') {
      return 'We could not reach the server. Check your connection and try again.';
    }
  }
  return 'Something went wrong. Please try again.';
}

export default function SignIn() {
  const { state, signIn } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const ready = username.trim() !== '' && password !== '';

  async function submit() {
    if (!ready || busy) return;
    setBusy(true);
    setError('');
    try {
      await signIn(username.trim(), password);
    } catch (e) {
      setError(messageFor(e));
      setBusy(false);
    }
  }

  return (
    <Screen>
      <Text accessibilityRole="header" style={type.title}>
        Puzzle it out. Grow your maths.
      </Text>
      {state.status === 'signedOut' && state.expired && (
        <Text style={type.body}>You were signed out to keep your account safe. Sign in again.</Text>
      )}
      <TextField
        label="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="username"
      />
      <TextField
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="current-password"
        onSubmitEditing={submit}
      />
      {error !== '' && (
        <Text accessibilityRole="alert" style={type.body}>
          {error}
        </Text>
      )}
      <Button label={busy ? 'Signing in…' : 'Sign in'} onPress={submit} disabled={!ready || busy} />
      <Text style={type.body}>Forgot your password? Ask a parent or teacher to help you.</Text>
    </Screen>
  );
}
