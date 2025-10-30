import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { pool } from './db.js';

dotenv.config();

const { DB_HOST = '127.0.0.1', DB_USER = 'root', DB_PASS = '', DB_NAME, DB_PORT } = process.env;
const parsedPass = DB_PASS ? DB_PASS.replace(/^['"]|['"]$/g, '') : '';

export async function initDb() {

  try {
    const connection = await mysql.createConnection({
      host: DB_HOST,
      user: DB_USER,
      password: parsedPass,
      port: DB_PORT ? Number(DB_PORT) : 8080,
    });

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
    console.log(`📦 Banco de dados "${DB_NAME}" verificado/criado.`);
    await connection.end();
  } catch (err) {
    console.error('❌ Não foi possível conectar ao servidor MySQL para criar o DB:', err.message);
    throw err; 
  }
  await pool.query(`
    CREATE TABLE IF NOT EXISTS pecas (
      id_peca INT AUTO_INCREMENT PRIMARY KEY,
      nome_peca VARCHAR(100) NOT NULL,
      descr_peca VARCHAR(255)
    );
  `);

  console.log('🧱 Tabela "pecas" verificada/criada.');

  const [rows] = await pool.query('SELECT COUNT(*) AS total FROM pecas');
  if (rows[0].total === 0) {
    await pool.query(`
      INSERT INTO pecas (nome_peca, descr_peca)
      VALUES 
        ('Filtro de óleo', 'Filtro para motor 1.6'),
        ('Pastilha de freio', 'Pastilha dianteira para veículos compactos'),
        ('Amortecedor', 'Amortecedor traseiro padrão');
    `);
    console.log('✨ Dados iniciais inseridos!');
  } else {
    console.log('📄 Banco já contém registros, nada a inserir.');
  }
}
