
import { notificationQueue } from "../queues/notificationQueue";
import { createBullBoard } from "@bull-board/api";
import { ExpressAdapter } from "@bull-board/express";
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';


const serverAdapter = new ExpressAdapter();

serverAdapter.setBasePath('/admin/queues');

createBullBoard({
  queues: [
    new BullMQAdapter(notificationQueue),
  ],
  serverAdapter,
});

export { serverAdapter };
