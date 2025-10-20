import { defineConfig } from '@mikro-orm/sqlite';

export default defineConfig({
  entities: [],
  /*
    'discovery.warnWhenNoEntities' can be removed once you provide your 'entities'
  */
  discovery: { warnWhenNoEntities: false },
  dbName: process.env.DATABASE_NAME,
  clientUrl: process.env.DATABASE_URL,
});
