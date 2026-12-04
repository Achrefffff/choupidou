import {type RouteConfig, index, route} from '@react-router/dev/routes';

export default [
  index('routes/_index.tsx'),
  route('a-propos', 'routes/a-propos.tsx'),
  route('equipe', 'routes/equipe.tsx'),
  route('presse', 'routes/presse.tsx'),
  route('partenaires', 'routes/partenaires.tsx'),
  route('nos-actions', 'routes/nos-actions.tsx'),
] satisfies RouteConfig;
