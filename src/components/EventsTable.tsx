import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Event } from "@/types/index";
import dayjs from "dayjs";

export interface EventsTableProps {
  filteredEvents: Event[]
  setShowForm: (val: boolean) => void
  setSelectedEvent: (val: Event) => void
}

const typeToText: Record<string, string> = {
  'Conference': 'Conferência',
  'Festival': 'Festival',
  'Workshop': 'Workshop',
}

export function EventsTable({
  filteredEvents,
  setShowForm,
  setSelectedEvent,
}: EventsTableProps) {
  return (
    <Table>
      <TableCaption>Final da lista</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Nome</TableHead>
          <TableHead>Data</TableHead>
          <TableHead>Tipo</TableHead>
          <TableHead>Ações</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {filteredEvents.map((event: Event) => (
          <TableRow key={event.id}>
            <TableCell className="font-medium">{event.name}</TableCell>
            <TableCell>{dayjs(event.date).format('DD/MM/YYYY')}</TableCell>
            <TableCell>{typeToText[event.type] ?? event.type}</TableCell>
            <TableCell>
              <button
                onClick={() => {
                  setSelectedEvent(event);
                  setShowForm(true);
                }}
                className="text-blue-600 text:lg hover:text-blue-800"
              >
                Editar
              </button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
