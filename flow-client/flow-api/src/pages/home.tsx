import { api } from '@/services/api';
import { useQuery } from '@tanstack/react-query';

export const Home = () => {
  const { data, error } = useQuery({
    queryKey: ['flow-api'],
    queryFn: () => api.get('api/v1').json(),
  });

  console.log(data, error);

  return <div>Home</div>;
};
