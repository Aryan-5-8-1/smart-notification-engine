import { Queue } from 'bullmq';
import { redisConnection } from '../config/redis';

export const notificationQueue = new Queue('notifications', {
  connection: redisConnection,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000,        // 1st retry: 2s, 2nd: 4s, 3rd: 8s
    }, 
    removeOnComplete: 100, // last 100 completed jobs rakhega
    removeOnFail: 50,      // last 50 failed jobs rakhega
  },
});