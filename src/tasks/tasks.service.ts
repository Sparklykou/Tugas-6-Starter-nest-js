import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private nextId = 1;

  findAll(): Task[] { return this.tasks; }

  findOne(id: number): Task {
    const task = this.tasks.find((item) => item.id === id);
    if (!task) throw new NotFoundException('Task tidak ditemukan');
    return task;
  }

  create(dto: CreateTaskDto): Task {
    const now = new Date().toISOString();
    const task: Task = {
      ...dto, id: this.nextId++, done: dto.done ?? false,
      createdAt: now, updatedAt: now,
    };
    this.tasks.push(task);
    return task;
  }

  update(id: number, dto: UpdateTaskDto): Task {
    const task = this.findOne(id);
    Object.assign(task, dto, { updatedAt: new Date().toISOString() });
    return task;
  }

  remove(id: number): { message: string } {
    this.findOne(id);
    this.tasks = this.tasks.filter((item) => item.id !== id);
    return { message: 'Task berhasil dihapus' };
  }
}
