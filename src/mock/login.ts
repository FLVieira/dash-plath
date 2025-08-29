import { Response, Server } from 'miragejs';

export const mockLoginRoutes = (server: Server) => {
server.post('/login', (_, request) => {
  const { email, password } = JSON.parse(request.requestBody);
  if (email && password) {
    return { ok: true, result: { user: { email } } };
  }
  return new Response(401, {}, { message: 'Invalid credentials' });
});
};
