# 1. Crear el package.json inicial
npm init -y

# 2. Instalar dependencias principales
npm install express sequelize mysql2 dotenv cors morgan bcrypt

# 3. Instalar herramientas de desarrollo (Sequelize CLI)
npm install --save-dev sequelize-cli

--------------------------------
// .sequelizerc
const path = require('path');

module.exports = {
  'config': path.resolve('src', 'config', 'config.js'),
  'models-path': path.resolve('src', 'models'),
  'seeders-path': path.resolve('src', 'seeders'),
  'migrations-path': path.resolve('src', 'migrations')
};

--------------------------------
Inicializar
    npx sequelize-cli init

Crear Modelo
    npx sequelize-cli model:generate --name User --attributes name:string,email:string

Ejecutar Migraciones
    npx sequelize-cli db:migrate

Deshacer Migración
    npx sequelize-cli db:migrate:undo

Crear Seeder
npx sequelize-cli seed:generate --name demo-user

Ejecutar Seeders
    npx sequelize-cli db:seed:all