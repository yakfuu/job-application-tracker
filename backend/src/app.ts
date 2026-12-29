import express, { type Express } from 'express';

// Ce dont l'application a besoin, fourni par celui qui la crée.
interface AppDependencies {
  checkDatabase: () => Promise<void>;
}

// Construit l'application sans la démarrer : les tests peuvent ainsi l'utiliser
// sans ouvrir de port, et lui passer une fausse vérification de base de données.
export function createApp({ checkDatabase }: AppDependencies): Express {
  const app = express();

  // Middleware : transforme le JSON reçu en objet JavaScript
  app.use(express.json());

  app.get('/', (req, res) => {
    res.json({ nom: 'Job Application Tracker' });
  });

  // L'API elle-même répond-elle ?
  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // L'API arrive-t-elle à parler à PostgreSQL ?
  app.get('/health/db', async (req, res) => {
    try {
      await checkDatabase();
      res.json({ status: 'ok' });
    } catch (error) {
      // Le détail reste dans les logs du serveur, jamais dans la réponse.
      console.error('Base de données injoignable :', error);
      res.status(503).json({ status: 'error' });
    }
  });

  return app;
}
