import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task, TaskStatus } from './entities/task.entity';

@Injectable()
export class TasksService {
    private tasks: Task[] = [];
    private currentId = 1;

    create(createTaskDto: CreateTaskDto, userId: number): Task {
        const task: Task = {
            id: this.currentId++,
            ...createTaskDto,
            status: createTaskDto.status || TaskStatus.PENDING,
            userId,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        this.tasks.push(task);
        return task;
    }

    findAll(userId: number): Task[] {
        return this.tasks.filter((task) => task.userId === userId);
    }

    findOne(id: number, userId: number): Task {
        const task = this.tasks.find((t) => t.id === id);
        if (!task) {
            throw new NotFoundException(`Task with ID ${id} not found`);
        }
        if (task.userId !== userId) {
            throw new ForbiddenException('You do not have access to this task');
        }
        return task;
    }

    update(id: number, updateTaskDto: UpdateTaskDto, userId: number): Task {
        const task = this.findOne(id, userId);
        Object.assign(task, updateTaskDto, { updatedAt: new Date() });
        return task;
    }

    remove(id: number, userId: number): void {
        const task = this.findOne(id, userId);
        const index = this.tasks.findIndex((t) => t.id === task.id);
        this.tasks.splice(index, 1);
    }
}
