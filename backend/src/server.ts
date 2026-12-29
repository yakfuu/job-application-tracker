import { createApp } from './app.ts';
import { checkDatabase } from './db.ts';

const port = Number(process.env.PORT ?? 4000);
const app = createApp({ checkDatabase });

app.listen(port, (error) => {
  if (error) throw error;
  console.log(`API lancée sur http://localhost:${port}`);
});
