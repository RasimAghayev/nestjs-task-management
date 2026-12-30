import { TypeOrmModuleOptions } from '@nestjs/typeorm';

// Connection settings come from the environment. The defaults match the
// postgres service in docker-compose.yml.
const env = process.env;

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: env.DB_HOST ?? 'postgres',
  port: Number(env.DB_PORT ?? 5432),
  username: env.DB_USERNAME ?? 'taskmanagement',
  password: env.DB_PASSWORD ?? 'taskmanagement',
  database: env.DB_DATABASE ?? 'taskmanagement',
  entities: [__dirname + '/../**/*.entity.{ts,js}'],
  synchronize: true,
};
