import express from 'express';
import dotenv from 'dotenv';
import notifyRoute from './routes/notify.route';
import { serverAdapter } from './Monitoring/bull_board';

dotenv.config();

const app = express();
app.use(express.json());

app.use(
  '/admin/queues',
  serverAdapter.getRouter()
);

app.use('/api', notifyRoute);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});