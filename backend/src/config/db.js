
// export default class Connection {
//   constructor(db, port, app) {
//     this.db = db;
//     this.port = port;
//     this.app = app;
//   }

//   async connect() {
//     try {
//       await this.db.sequelize.authenticate();
//       await this.db.sequelize.sync({ alter: true });
//       console.log("Tablas sincronizadas");
//       console.log("✅ Connection has been established successfully.");
//     } catch (err) {
//       console.error("❌ Unable to connect to the database:", err.message);
//     }
//   }

//   server() {
//     this.app.listen(this.port, () => {
//       console.log(`Server running on port ::: ${this.port} `);
//     });
//   }
// }


'use strict';

class Connection {
  constructor(db, port, app) {
    this.db = db;
    this.port = port;
    this.app = app;
  }

  async connect() {
    try {
      // Verifica la conexión
      await this.db.sequelize.authenticate();
      
      // Sincroniza los modelos con la base de datos
      // 'alter: true' actualizará las columnas existentes sin borrar datos
      await this.db.sequelize.sync({ alter: false });
      
      console.log("Tablas sincronizadas");
      console.log("✅ Connection has been established successfully.");
    } catch (err) {
      console.error("❌ Unable to connect to the database:", err.message);
    }
  }

  server() {
    this.app.listen(this.port, () => {
      console.log(`Server running on port ::: ${this.port}`);
    });
  }
}

// Exportación en formato CommonJS
module.exports = Connection;