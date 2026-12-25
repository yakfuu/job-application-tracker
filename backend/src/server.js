import express from 'express';

const app = express();
const port = process.env.PORT;

// Middleware : transforme le JSON reçu en objet JavaScript
app.use(express.json());

// Route : répond à GET /health
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/', (req,res)=>{
  res.json({nom :'Job Application Tracker'});
});


app.listen(port, (error) => {
  if (error) throw error;
  console.log(`API lancée sur http://localhost:${port}`);
});