const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || "postgres",
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: {
    rejectUnauthorized: false,
  },
  connectionTimeoutMillis: 10000,
});

async function testConnection() {
  console.log("🔄 Attempting SSL connection to:", pool.options.host);

  try {
    const client = await pool.connect();
    const result = await client.query("SELECT NOW() as current_time");
    console.log("✅ Database connected successfully!");
    console.log("Current time:", result.rows[0].current_time);
    client.release();
  } catch (error) {
    console.error("❌ Connection failed:");
    console.error("Error message:", error.message);
    console.error("Error code:", error.code);
  } finally {
    await pool.end();
  }
}

testConnection();
