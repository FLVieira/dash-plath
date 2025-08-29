import { Filters } from "../hooks/useEvents";

export interface EventsTableHeaderProps {
  filters: Filters
  setShowForm: (val: boolean) => void
  setFilters: (val: Filters) => void
}

export function EventsTableHeader({
  setShowForm,
  setFilters,
  filters
}: EventsTableHeaderProps) {
  return (
    <>
      <h1 className="text-2xl font-bold pt-5 text-sky-800">Eventos</h1>

      <div className="my-4 flex space-x-4 items-center">
        <div>
          <label className="block text-sm font-medium text-gray-700">Filtre por tipo</label>
          <select
            value={filters.type}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setFilters({ ...filters, type: e.target.value })}
            className="mt-1 p-2 border rounded"
          >
            <option value="">Todos os tipos</option>
            <option value="Conference">Conferência</option>
            <option value="Festival">Festival</option>
            <option value="Workshop">Workshop</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Filtro por data</label>
          <input
            type="date"
            value={filters.date}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setFilters({ ...filters, date: e.target.value })}
            className="mt-1 p-2 border rounded"
          />
        </div>
      </div>

      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-sky-600 text-white rounded hover:bg-sky-700"
        >
          Criar evento
        </button>
      </div>
    </>
  );
}
