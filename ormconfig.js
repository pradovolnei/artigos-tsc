const path = require('path');
require('dotenv').config();

module.exports = {
  type: 'mysql',
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [path.join(__dirname, '**/*.entity{.ts,.js}')],
  migrations: [path.join(__dirname, 'src/database/migrations/*{.ts,.js}')],
  subscribers: [path.join(__dirname, 'src/database/subscribers/*{.ts,.js}')],
  seeds: [path.join(__dirname, 'src/database/seeds/*{.ts,.js}')],
  cli: {
    migrationsDir: 'src/database/migrations',
    subscribersDir: 'src/database/subscribers',
  },
};