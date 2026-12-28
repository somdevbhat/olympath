import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Text } from 'react-native';
import { useAuth } from '../../auth/AuthContext';
import { Button } from '../../components/Button';
import { Screen } from '../../components/Screen';
import { TopicCard } from '../../components/TopicCard';
import { colors, type } from '../../theme';
import { TOPICS_PATH, type Topic } from '../../topics/api';

export default function Topics() {
  const { state, signOut, authRequest } = useAuth();
  const [topics, setTopics] = useState<Topic[] | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    try {
      const result = await authRequest<Topic[]>(TOPICS_PATH);
      setTopics(result);
      setFailed(false);
    } catch {
      // An expired session is already handled by authRequest.
      setFailed(true);
    }
  }, [authRequest]);

  useEffect(() => {
    // State is only set after the server replies.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  if (state.status !== 'signedIn') return null;

  function retry() {
    setFailed(false);
    void load();
  }

  return (
    <Screen>
      <Text accessibilityRole="header" style={type.title}>
        Hi {state.user.name}, what shall we solve?
      </Text>
      <Text style={type.body}>Class {state.user.grade}. Pick a topic.</Text>

      {failed ? (
        <>
          <Text accessibilityRole="alert" style={type.body}>
            We could not load your topics. Check your connection.
          </Text>
          <Button label="Try again" onPress={retry} />
        </>
      ) : topics === null ? (
        <ActivityIndicator accessibilityLabel="Loading topics" color={colors.ink} size="large" />
      ) : topics.length === 0 ? (
        <Text style={type.body}>No topics yet. Please check again later.</Text>
      ) : (
        topics.map((topic) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            onPress={() =>
              router.push({ pathname: '/question/[topicId]', params: { topicId: topic.id } })
            }
          />
        ))
      )}

      <Button label="Sign out" variant="secondary" onPress={signOut} />
    </Screen>
  );
}
