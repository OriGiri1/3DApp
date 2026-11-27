import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No incremental cache binding: the page is static and every API route is no-store.
export default defineCloudflareConfig();
