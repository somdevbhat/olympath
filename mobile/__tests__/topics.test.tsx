import { fireEvent, render, screen } from '@testing-library/react-native';
import Topics from '../src/app/(app)/index';

const mockPush = jest.fn();
const mockRequest = jest.fn();
const mockAuth = {
  state: { status: 'signedIn', user: { id: 'u1', name: 'Riya', grade: 6 } },
  signOut: jest.fn(),
  authRequest: mockRequest,
};
jest.mock('expo-router', () => ({ router: { push: (to: unknown) => mockPush(to) } }));
jest.mock('../src/auth/AuthContext', () => ({ useAuth: () => mockAuth }));

beforeEach(() => jest.clearAllMocks());

test('opens available topics only', async () => {
  mockRequest.mockResolvedValue([
    { id: 'nt', name: 'Number Theory', description: 'Factors', available: true },
    { id: 'geo', name: 'Geometry', description: 'Shapes', available: false },
  ]);
  await render(<Topics />);

  await fireEvent.press(await screen.findByRole('button', { name: /Geometry. Coming soon/ }));
  expect(mockPush).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByRole('button', { name: /Number Theory/ }));
  expect(mockPush).toHaveBeenCalledWith({
    pathname: '/question/[topicId]',
    params: { topicId: 'nt' },
  });
});

test('offers a retry after a failure', async () => {
  mockRequest.mockRejectedValueOnce(new Error('offline')).mockResolvedValue([]);
  await render(<Topics />);
  await fireEvent.press(await screen.findByRole('button', { name: 'Try again' }));
  expect(await screen.findByText(/No topics yet/)).toBeTruthy();
});
