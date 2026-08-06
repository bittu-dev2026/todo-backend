const mysql = require("mysql2");
require("dotenv").config();

const connection = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

connection.getConnection((error, conn) => {
    if (error) {
        console.log("Database Connection Failed");
        console.log(error.message);
        return;
    }

    console.log("MySQL Connected Successfully");
    conn.release();
});

module.exports = connection;