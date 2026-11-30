import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("projects/example-project", "routes/example-project.tsx"),
] satisfies RouteConfig;
