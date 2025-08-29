/* eslint-disable @typescript-eslint/no-var-requires */
import { makeServer } from '@/mock/makeServer';
import { Event } from '@/types/index';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, jest, spyOn, test } from 'bun:test';
import { Server } from 'miragejs';
import { EventForm } from '../EventForm';

const mockUseForm = {
  formData: { name: '', date: '', type: '' },
  setFormData: (newData: Partial<Event>) => {
    mockUseForm.formData = { ...mockUseForm.formData, ...newData };
  },
  handleSubmit: async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  },
};

let server: Server;

beforeEach(() => {
  server = makeServer({ environment: 'test' });
  spyOn(require('@/hooks/useForm'), 'useForm').mockReturnValue(mockUseForm);
});

afterEach(() => {
  server.shutdown();
  jest.restoreAllMocks();
});

const mockOnSave = jest.fn();
const mockOnCancel = jest.fn();

const renderComponent = (props?: { event: Event }) =>
  render(
    <EventForm
      event={props?.event ?? undefined}
      onSave={mockOnSave}
      onCancel={mockOnCancel}
    />
  );

afterEach(cleanup)

describe('EventForm Component', () => {
  test('should render Create Event form when no event is provided', () => {
    // Arrange
    renderComponent();

    // Assert
    expect(screen.getByText('Criar evento')).toBeTruthy();
    expect(screen.getByText('Nome')).toBeTruthy();
    expect(screen.getByText('Data')).toBeTruthy();
    expect(screen.getByText('Tipo')).toBeTruthy();
    expect(screen.getByText('Cancelar')).toBeTruthy();
    expect(screen.getByText('Salvar')).toBeTruthy();
  });

  test('should call onCancel when Cancel button is clicked', () => {
    // Arrange
    renderComponent();

    // Act
    const cancelButton = screen.getByText('Cancelar');
    fireEvent.click(cancelButton);

    // Assert
    expect(mockOnCancel).toHaveBeenCalled();
  });

  // ... Outros interações podem ser testadas aqui
});
