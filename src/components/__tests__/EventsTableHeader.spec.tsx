import { Filters } from '@/hooks/useEvents';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, jest, test } from 'bun:test';
import { EventsTableHeader, EventsTableHeaderProps } from '../EventsTableHeader';

const mockFilters: Filters = {
  type: '',
  date: '',
};

const mockSetFilters = (_: Filters) => undefined;
const mockSetShowForm = (_: boolean) => undefined;

const renderComponent = (props: Partial<EventsTableHeaderProps> = {}) =>
  render(
    <EventsTableHeader
      filters={props.filters ?? mockFilters}
      setFilters={props.setFilters ?? mockSetFilters}
      setShowForm={props.setShowForm ?? mockSetShowForm}
    />
  );

afterEach(cleanup)

describe('EventsTableHeader Component', () => {
  test('should render header with title and filter inputs', () => {
    // Arrange
    renderComponent();

    // Assert
    expect(screen.getByText('Eventos')).toBeTruthy();
    expect(screen.getAllByText('Filtre por tipo')).toBeTruthy();
    expect(screen.getAllByText('Filtro por data')).toBeTruthy();
    expect(screen.getByText('Criar evento')).toBeTruthy();
  });

  test('should call setShowForm when Create Event button is clicked', () => {
    // Arrange
    const mockSetShowForm = jest.fn()
    renderComponent({ setShowForm: mockSetShowForm });

    // Act
    const createButton = screen.getByRole('button');
    fireEvent.click(createButton);

    // Assert
    expect(mockSetShowForm).toHaveBeenCalledWith(true);
  });

  // ... Outros interações podem ser testadas aqui
});
