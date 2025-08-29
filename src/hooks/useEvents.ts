import { getAllEvents, GetAllEventsApiResponse } from "@/services/api/core/events";
import { BasePaginationRequest } from "@/services/api/types";
import { Event } from "@/types/index";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export interface Filters {
  type: string;
  date: string;
}

export function useEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [filters, setFilters] = useState<Filters>({ type: '', date: '' });

  const loadAllEvents = async (params: BasePaginationRequest) => {
    const listEventsReq = await getAllEvents(params);
    if (listEventsReq.ok) {
      const result = listEventsReq.result as GetAllEventsApiResponse;
      setEvents(result.data);
    } else {
      const error = listEventsReq.result as Error;
      toast.error(error.message || 'Houve um erro ao buscar os eventos. Por favor, tente novamente mais tarde.', {
        position: 'top-right',
        autoClose: 5000,
      });
    }
  };

  useEffect(() => {
    loadAllEvents({ _page: 1, _size: 10 });
  }, []);

  const filteredEvents = events.filter((event: Event) => {
    const matchesType = filters.type ? event.type === filters.type : true;
    const matchesDate = filters.date ? event.date === filters.date : true;
    return matchesType && matchesDate;
  })

  return {
    filteredEvents,
    showForm,
    setShowForm,
    selectedEvent,
    setSelectedEvent,
    setFilters,
    filters,
    loadAllEvents
  }
}
