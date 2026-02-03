import { Process, Processor } from '@nestjs/bull';
import type { Job } from 'bull';

@Processor('email')
export class EmailProcessor {
    @Process('welcome')
    async handleWelcomeEmail(job: Job) {
        const { email, name, timestamp } = job.data;
        console.log(`\n=== Processing Welcome Email ===`);
        console.log(`To: ${email}`);
        console.log(`Name: ${name}`);
        console.log(`Queued at: ${timestamp}`);

        // Simula delay de envio de email
        await new Promise((resolve) => setTimeout(resolve, 2000));

        console.log(`✅ Welcome email sent successfully to ${email}\n`);
    }

    @Process('task-notification')
    async handleTaskNotification(job: Job) {
        const { email, taskTitle, timestamp } = job.data;
        console.log(`\n=== Processing Task Notification ===`);
        console.log(`To: ${email}`);
        console.log(`Task: ${taskTitle}`);
        console.log(`Queued at: ${timestamp}`);

        // Simula delay de envio de email
        await new Promise((resolve) => setTimeout(resolve, 1500));

        console.log(`✅ Task notification sent successfully to ${email}\n`);
    }
}
