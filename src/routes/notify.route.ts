import { Router, Request, Response } from 'express';
import { notificationQueue } from '../queues/notificationQueue';
import { Job} from 'bullmq';
import { checkRateLimit } from '../services/rateLimiter';


const router = Router();

router.post('/notify', async (req: Request, res: Response) => {
  const { userId, channel, message, priority } = req.body;

  // Basic validation
  if (!userId || !channel || !message) {
    return res.status(400).json({ error: 'userId, channel, message required' });
  }

  const validChannels = ['email', 'sms', 'push', 'webhook'];
  if (!validChannels.includes(channel)) {
    return res.status(400).json({ error: 'Invalid channel' });
  }


  const allowed = await checkRateLimit(userId, channel);
  if (!allowed) {
    return res.status(429).json({
      error: 'Rate limit exceeded',
      message: 'Max 5 notifications per minute per channel',
    });
  }


  // Priority map — HIGH = 1, NORMAL = 5, LOW = 10
  const priorityMap: Record<string, number> = {
    high: 1,
    normal: 5,
    low: 10,
  };

  const job = await notificationQueue.add(
    'send-notification',
    { userId, channel, message },
    { priority: priorityMap[priority] || 5 }
  );

  return res.status(202).json({
    message: 'Notification queued',
    jobId: job.id,
  });
});




router.get('/:jobId',async(req:Request,res:Response)=>{

  const job = await Job.fromId(notificationQueue, (req.params.jobId as string));
   if (!job) {
    return res.status(404).json({ error: 'job  not found' });
  }
  

  const status = await job.getState();

  return res.status(200).json({
    JobId:req.params.jobId,
    Status:status,
    Attempt:job.attemptsMade,
  })

})


router.post('/NotificationMonitoring',(request,response)=>{

})


export default router;