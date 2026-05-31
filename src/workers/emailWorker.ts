import { Worker, Job } from 'bullmq';
import { redisConnection } from '../config/redis';

interface NotificationJob {
  userId: string;
  channel: string;
  message: string;
}

const emailWorker = new Worker(
  'notifications',
  async (job: Job<NotificationJob>) => {
    const { userId, message } = job.data;

    // Abhi console log — baad mein Nodemailer/SES lagaenge
    console.log(`[EMAIL] Sending to user ${userId}: ${message}`);

    // Simulate async send
    await new Promise((resolve) => setTimeout(resolve, 500));

    console.log(`[EMAIL] Done — Job ${job.id}`);
  },
  {
    connection: redisConnection,
    concurrency: 5, // ek saath 5 jobs process karega
  }
);

emailWorker.on('completed', (job) => {
  console.log(`Job ${job.id} completed`);
});

emailWorker.on('failed', (job, err) => {
  console.error(`Job ${job?.id} failed:`, err.message);
});

export default emailWorker;