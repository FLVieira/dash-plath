import { createEvent, updateEvent } from "@/services/api/core/events";
import { Event } from "@/types/index";
import { useState } from "react";
import { toast } from "react-toastify";

interface Props {
  event?: Partial<Event>;
  onSave: () => void;
}

export function useForm({ event, onSave }: Props) {
  const [formData, setFormData] = useState<Partial<Event>>(event ?? { name: '', date: '', type: '' });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      if (event?.id) {
        const updateReq = await updateEvent(event.id, formData as Omit<Event, "id">);
        if (updateReq.ok) {
          toast.success('Evento atualizado com sucesso.', {
            position: 'top-right',
            autoClose: 3000,
          });
          onSave();
        } else {
          const error = updateReq.result as Error;
          toast.error(error.message || 'Falha ao atualizar o evento. Tente novamente.', {
            position: 'top-right',
            autoClose: 5000,
          });
        }
      } else {
        const createReq = await createEvent(formData as Omit<Event, "id">);
        if (createReq.ok) {
          toast.success('Evento criado com sucesso!', {
            position: 'top-right',
            autoClose: 3000,
          });
          onSave();
        } else {
          const error = createReq.result as Error;
          toast.error(error.message || 'Faha ao criar evento. Tente novamente mais tarde.', {
            position: 'top-right',
            autoClose: 5000,
          });
        }
      }
    } catch (err) {
      toast.error('Erro inesperado, tente novamente.', {
        position: 'top-right',
        autoClose: 5000,
      });
    }
  }

  return {
    setFormData,
    formData,
    handleSubmit
  }
}
