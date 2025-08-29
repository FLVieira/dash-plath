import { makeServer } from '@/mock/makeServer';
import { LoginCredentials } from '@/pages/Login';
import { act, cleanup, renderHook } from '@testing-library/react-hooks';
import { afterEach, beforeEach, describe, expect, jest, mock, test } from 'bun:test';
import { Server } from 'miragejs';
import { useLogin } from '../useLogin';

const mockToast = {
  success: () => undefined,
  error: () => undefined,
};

mock.module('react-toastify', () => ({
  toast: {
    success: mockToast.success,
    error: mockToast.error,
  },
}));

const mockNavigate = jest.fn()

mock.module('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
  MemoryRouter: ({ children }: { children: React.ReactNode }) => children,
}));

let server: Server;

beforeEach(() => {
  server = makeServer({ environment: 'test' });
});

afterEach(() => {
  server.shutdown();
  jest.restoreAllMocks();
});

afterEach(cleanup);

describe('useLogin Hook', () => {
  test('should call onSubmit with valid credentials and trigger navigation', async () => {
    // Arrange
    mockToast.success = jest.fn()
    server.post('/api/login', () => ({ ok: true, result: { user: { email: 'test@example.com' } } }));
    const { result } = renderHook(() => useLogin());
    const credentials: LoginCredentials = {
      email: 'test@example.com',
      password: 'password123',
    };

    // Act
    await act(async () => {
      await result.current.onSubmit(credentials);
    });

    // Assert
    expect(mockNavigate).toHaveBeenCalledWith('/eventos');
  });

  // ... Outros casos podem ser testados aqui
});
