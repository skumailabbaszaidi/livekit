import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../api/auth';
import { useAuthStore } from '../store/auth';
import { toast } from 'sonner';

export function useLogin() {
  const { setToken, setUser } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      login(email, password),
    onSuccess: (data) => {
      setToken(data.token);
      setUser(data.user);
      navigate('/dashboard');
      toast.success('Welcome back!');
    },
    onError: (error: unknown) => {
      const msg =
        (error as { response?: { data?: { message?: string } } }).response?.data?.message ??
        'Login failed. Check your credentials.';
      toast.error(msg);
    },
  });
}

export function useRegister() {
  const { setToken, setUser } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ({
      name,
      email,
      password,
    }: {
      name: string;
      email: string;
      password: string;
    }) => register(name, email, password),
    onSuccess: (data) => {
      setToken(data.token);
      setUser(data.user);
      navigate('/dashboard');
      toast.success('Account created!');
    },
    onError: (error: unknown) => {
      const msg =
        (error as { response?: { data?: { message?: string } } }).response?.data?.message ??
        'Registration failed.';
      toast.error(msg);
    },
  });
}
