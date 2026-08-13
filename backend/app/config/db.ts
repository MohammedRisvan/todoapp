import { Pool } from 'pg';

// Load environment variables 
import 'dotenv/config';   
// Create a connection pool
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432', 10),
  // Optional: SSL configuration for production
  // ssl: { rejectUnauthorized: false } 
});

// Test the connection
pool.connect((err, client, release) => {
  if (err) {
    return console.error('Error acquiring client', err.stack);
  }
  console.log('Successfully connected to PostgreSQL');
  release();
});

export async function verifyConnection(): Promise<boolean> {
  try {
    const client = await pool.connect();
    await client.query('SELECT NOW()');
    client.release();
    console.log('✅ Database connection verified successfully.');
    return true;
  } catch (err) {
    console.error('❌ Database connection failed:', err);
    return false;
  }
}


// Optional: Run verification immediately when this file is imported
// verifyConnection();


export default pool;