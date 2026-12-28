import { fireEvent, render, screen } from '@testing-library/react-native';
import { Button } from '../src/components/Button';

test('calls onPress when tapped', async () => {
  const onPress = jest.fn();
  await render(<Button label="Check answer" onPress={onPress} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Check answer' }));
  expect(onPress).toHaveBeenCalledTimes(1);
});

test('ignores taps while disabled', async () => {
  const onPress = jest.fn();
  await render(<Button label="Check answer" onPress={onPress} disabled />);
  await fireEvent.press(screen.getByRole('button', { name: 'Check answer' }));
  expect(onPress).not.toHaveBeenCalled();
});
