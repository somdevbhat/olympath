import { fireEvent, render, screen } from '@testing-library/react-native';
import SignIn from '../src/app/sign-in';
import { ApiError } from '../src/api/client';

const mockSignIn = jest.fn();
jest.mock('../src/auth/AuthContext', () => ({
  useAuth: () => ({ state: { status: 'signedOut', expired: false }, signIn: mockSignIn }),
}));

test('needs both fields, then shows one message for wrong details', async () => {
  mockSignIn.mockRejectedValue(new ApiError('no', 'http', 401));
  await render(<SignIn />);
  const button = () => screen.getByRole('button', { name: 'Sign in' });

  await fireEvent.changeText(screen.getByLabelText('Username'), 'riya');
  expect(button()).toBeDisabled();
  await fireEvent.changeText(screen.getByLabelText('Password'), 'wrong');
  await fireEvent.press(button());

  expect(await screen.findByText('That username or password is not right.')).toBeTruthy();
});
