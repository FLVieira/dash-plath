import { EventsTable } from "@/components/EventsTable";
import { EventsTableHeader } from "@/components/EventsTableHeader";
import { EventForm } from "../../components/EventForm";
import { useEvents } from "../../hooks/useEvents";

export function EventsList() {
  const {
    filteredEvents,
    showForm,
    setShowForm,
    selectedEvent,
    setSelectedEvent,
    setFilters,
    filters,
    loadAllEvents
  } = useEvents();

  return (
    <div className="p-6">
      <EventsTableHeader filters={filters} setShowForm={setShowForm} setFilters={setFilters} />
      <EventsTable filteredEvents={filteredEvents} setShowForm={setShowForm} setSelectedEvent={setSelectedEvent} />

      {showForm && (
        <EventForm
          event={selectedEvent ?? undefined}
          onSave={() => {
            loadAllEvents({ _page: 1, _size: 20 });
            setShowForm(false);
            setSelectedEvent(null);
          }}
          onCancel={() => {
            setShowForm(false);
            setSelectedEvent(null);
          }}
        />
      )}
    </div>
  );
}
