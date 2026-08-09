import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('monorepo', 'routes/monorepo.tsx'),
  route('workflow', 'routes/workflow.tsx'),
] satisfies RouteConfig;
