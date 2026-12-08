import {type RouteConfig, index, route} from '@react-router/dev/routes';

export default [
  index('routes/_index.tsx'),
  route('a-propos', 'routes/a-propos.tsx'),
  route('equipe', 'routes/equipe.tsx'),
  route('presse', 'routes/presse.tsx'),
  route('partenaires', 'routes/partenaires.tsx'),
  route('nos-actions', 'routes/nos-actions.tsx'),
  route('application', 'routes/application.tsx'),
  route('boutique', 'routes/boutique.tsx'),
  route('actualites', 'routes/actualites.tsx'),
  route('actualites/:handle', 'routes/actualites.$handle.tsx'),
  route('faire-un-don', 'routes/faire-un-don.tsx'),
  route('contact', 'routes/contact.tsx'),
  route('mentions-legales', 'routes/mentions-legales.tsx'),
  route('confidentialite', 'routes/confidentialite.tsx'),
] satisfies RouteConfig;
