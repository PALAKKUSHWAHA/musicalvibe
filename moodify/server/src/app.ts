import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { json, urlencoded } from 'express';
import routes from './routes';

const app = express();

// Middleware
app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(bodyParser.json());

// Routes
app.use('/api', routes);

// Error handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

export default app;