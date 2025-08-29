import { makeServer } from '@/mock/makeServer';
import { Event } from '@/types/index';
import { act, cleanup, renderHook } from '@testing-library/react-hooks';
import { afterEach, beforeEach, describe, expect, jest, mock, test } from 'bun:test';
import { Server } from 'miragejs';
import { useForm } from '../useForm';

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

let server: Server;

beforeEach(() => {
  server = makeServer({ environment: 'test' });
});

afterEach(() => {
  server.shutdown();
});

const mockEvent: Partial<Event> = {
  id: 'event_1',
  name: 'Tech Conference',
  date: '2025-09-01',
  type: 'Conference',
};

const mockOnSave = () => undefined;

afterEach(cleanup);

describe('useForm Hook', () => {
  test('should initialize with default form data when no event is provided', () => {
    // Arrange
    const { result } = renderHook(() => useForm({ onSave: mockOnSave }));

    // Assert
    expect(result.current.formData).toEqual({ name: '', date: '', type: '' });
  });

  test('should initialize with provided event data', () => {
    // Arrange
    const { result } = renderHook(() => useForm({ event: mockEvent, onSave: mockOnSave }));

    // Assert
    expect(result.current.formData).toEqual(mockEvent);
  });

  test('should update form data with setFormData', () => {
    // Arrange
    const { result } = renderHook(() => useForm({ onSave: mockOnSave }));

    // Act
    act(() => {
      result.current.setFormData({
        name: 'New Event',
        date: '2025-10-01',
        type: 'Workshop',
      });
    });

    // Assert
    expect(result.current.formData).toEqual({
      name: 'New Event',
      date: '2025-10-01',
      type: 'Workshop',
    });
  });

  test('should call createEvent on successful form submission for create', async () => {
    // Arrange
    const mockOnSave = jest.fn()
    server.post('/events', () => ({ ok: true, result: { id: 'event_2', ...mockEvent } }));
    const { result } = renderHook(() => useForm({ onSave: mockOnSave }));

    // Act
    await act(async () => {
      await result.current.handleSubmit({ preventDefault: () => undefined } as React.FormEvent<HTMLFormElement>);
    });

    // Assert
    expect(mockOnSave).toHaveBeenCalled();
  });

  // ... Outros casos podem ser testados aqui
});
