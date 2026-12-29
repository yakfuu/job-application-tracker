import pg from 'pg';

// Un pool garde quelques connexions ouvertes et les réutilise : ouvrir une
// connexion à chaque requête HTTP serait lent.
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 3000,
});

// Sans cet écouteur, la coupure d'une connexion inactive (base redémarrée)
// ferait planter tout le serveur.
pool.on('error', (error) => {
  console.error('Connexion PostgreSQL perdue :', error.message);
});

export async function checkDatabase(): Promise<void> {
  await pool.query('SELECT 1');
}
