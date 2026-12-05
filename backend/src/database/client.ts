import { createClient } from "@sanity/client";
import { env } from "../env.js";

const client = createClient({
  projectId: 'r6dylyos',
  dataset: 'production',
  apiVersion: '2023-07-01',
  token: env.SANITY_TOEKN || "",
  useCdn: false,
});

export { client };