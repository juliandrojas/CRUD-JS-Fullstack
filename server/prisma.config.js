import "dotenv/config";
import { defineConfig } from "@prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // IMPORTANTE: Se usa DIRECT_URL (puerto 5432) para las migraciones y db push
    url: process.env.DIRECT_URL,
  },
});
