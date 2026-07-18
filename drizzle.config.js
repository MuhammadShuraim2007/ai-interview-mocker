/** @type { import("drizzle-kit").Config } */
export default {
  schema: "./utils/schema.js",
  dialect: 'postgresql',
  dbCredentials: {
    url: 'postgresql://neondb_owner:npg_kvwG4gNrM5Ot@ep-twilight-lake-at4z1075-pooler.c-9.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'

  }
};