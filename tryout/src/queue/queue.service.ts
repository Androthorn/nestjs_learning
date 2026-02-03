import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull';

@Injectable()
export class QueueService {
    constructor(@InjectQueue('email') private emailQueue: Queue) { }

    async sendWelcomeEmail(email: string, name: string) {
        await this.emailQueue.add('welcome', {
            email,
            name,
            timestamp: new Date(),
        });
        console.log(`Welcome email job added to queue for ${email}`);
    }

    async sendTaskNotification(email: string, taskTitle: string) {
        await this.emailQueue.add('task-notification', {
            email,
            taskTitle,
            timestamp: new Date(),
        });
        console.log(`Task notification job added to queue for ${email}`);
    }
}
