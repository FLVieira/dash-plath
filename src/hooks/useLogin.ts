import { config } from '@/config';
import { LoginCredentials } from '@/pages/Login';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export function useLogin() {
  const navigate = useNavigate();

  const onSubmit = async (data: LoginCredentials) => {
    try {
      const response = await fetch(config.API_BASE_URL + '/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success('Logado com sucesso.', {
          position: 'top-right',
          autoClose: 3000,
        });
        navigate('/eventos')
      } else {
        const error = await response.json();
        toast.error(error.message || 'O login falhou. Tente novamente.', {
          position: 'top-right',
          autoClose: 5000,
        });
      }
    } catch (err) {
      toast.error('Erro inesperado. Tente novamente.', {
        position: 'top-right',
        autoClose: 5000,
      });
    }
  };

  return {
    onSubmit,
  }
}
