import type { Config } from "@react-router/dev/config";

export default {
  appDirectory: "src",
  ssr: false,
  prerender: true,
  routeDiscovery: { mode: "initial" },
} satisfies Config;
