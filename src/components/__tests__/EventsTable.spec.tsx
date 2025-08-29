/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Event } from '@/types/index';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, jest, test } from 'bun:test';
import dayjs from 'dayjs';
import { EventsTable, EventsTableProps } from '../EventsTable';

const mockEvents: Event[] = [
  {
    id: 'event_1',
    name: 'Tech Conference',
    date: '2025-09-01',
    type: 'Conference',
  },
  {
    id: 'event_2',
    name: 'Music Festival',
    date: '2025-10-15',
    type: 'Festival',
  },
];

const mockSetShowForm = (_: boolean) => undefined;
const mockSetSelectedEvent = (_: Event | null) => undefined;

const renderComponent = (props: Partial<EventsTableProps> = {}) =>
  render(
    <EventsTable
      filteredEvents={props.filteredEvents ?? mockEvents}
      setShowForm={props.setShowForm ?? mockSetShowForm}
      setSelectedEvent={props.setSelectedEvent ?? mockSetSelectedEvent}
    />
  );

afterEach(cleanup)

describe('EventsTable Component', () => {
  test('should render table with correct headers and caption', () => {
    // Arrange
    renderComponent();

    // Assert
    expect(screen.getByText('Nome')).toBeTruthy();
    expect(screen.getByText('Data')).toBeTruthy();
    expect(screen.getByText('Tipo')).toBeTruthy();
    expect(screen.getByText('Ações')).toBeTruthy();
  });

  test('should render all events in the table', () => {
    // Arrange
    renderComponent();

    // Assert
    mockEvents.forEach((event) => {
      expect(screen.getByText(event.name)).toBeTruthy();
      expect(screen.getByText(dayjs(event.date).format('DD/MM/YYYY'))).toBeTruthy();
      expect(screen.getAllByText('Editar', { selector: `button` })).toBeTruthy();
    });
  });

  test('should call setSelectedEvent and setShowForm when Edit button is clicked', async () => {
    // Arrange
    const mockSetShowForm = jest.fn()
    const mockSetSelectedEvent = jest.fn()

    renderComponent({ setShowForm: mockSetShowForm, setSelectedEvent: mockSetSelectedEvent });

    // Act
    const editButton = screen.getAllByText('Editar')[0];
    fireEvent.click(editButton);

    // Assert
    // @ts-ignore
    await waitFor(() => {
      expect(mockSetSelectedEvent).toHaveBeenCalledWith(mockEvents[0]);
      expect(mockSetShowForm).toHaveBeenCalledWith(true);
    })
  });

  // ... Outros interações podem ser testadas aqui
});
