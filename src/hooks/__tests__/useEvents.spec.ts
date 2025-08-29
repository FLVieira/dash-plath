import { fakeEventsList } from '@/mock/events';
import { makeServer } from '@/mock/makeServer';
import { act, cleanup, renderHook } from '@testing-library/react-hooks';
import { afterEach, beforeEach, describe, expect, mock, test } from 'bun:test';
import { Server } from 'miragejs';
import { useEvents } from '../useEvents';

const mockToastError = () => undefined;
const mockToast = {
  error: mockToastError,
};

mock.module('react-toastify', () => ({
  toast: {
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

afterEach(cleanup);

describe('useEvents Hook', () => {
  test('should initialize with correct default state', () => {
    // Arrange
    const { result } = renderHook(() => useEvents());

    // Assert
    expect(result.current.filteredEvents).toEqual([]);
    expect(result.current.showForm).toBe(false);
    expect(result.current.selectedEvent).toBe(null);
    expect(result.current.filters).toEqual({ type: '', date: '' });
  });

  test('should load events on mount', async () => {
    // Arrange
    const { result, waitForNextUpdate } = renderHook(() => useEvents());

    // Act
    await waitForNextUpdate();

    // Assert
    expect(result.current.filteredEvents).toEqual(fakeEventsList);
  });

  test('should filter events by type', async () => {
    // Arrange
    const { result, waitForNextUpdate } = renderHook(() => useEvents());
    await waitForNextUpdate();

    // Act
    act(() => {
      result.current.setFilters({ type: 'Conference', date: '' });
    });

    // Assert
    const expectedFilteredEvents = fakeEventsList.filter((event) => event.type === 'Conference');
    expect(result.current.filteredEvents).toEqual(expectedFilteredEvents);
  });

  test('should filter events by date', async () => {
    // Arrange
    const { result, waitForNextUpdate } = renderHook(() => useEvents());
    await waitForNextUpdate();

    // Act
    const targetDate = fakeEventsList[0].date;
    act(() => {
      result.current.setFilters({ type: '', date: targetDate });
    });

    // Assert
    const expectedFilteredEvents = fakeEventsList.filter((event) => event.date === targetDate);
    expect(result.current.filteredEvents).toEqual(expectedFilteredEvents);
  });

  test('should update showForm state', () => {
    // Arrange
    const { result } = renderHook(() => useEvents());

    // Act
    act(() => {
      result.current.setShowForm(true);
    });

    // Assert
    expect(result.current.showForm).toBe(true);
  });

  // ... Outros casos podem ser testados aqui
});
