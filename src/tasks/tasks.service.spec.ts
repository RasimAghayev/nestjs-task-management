import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { TasksService } from './tasks.service';
import { TaskRepository } from './task.repository';
import { Task } from './task.entity';
import { TaskStatus } from './task-status.enum';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto';
import { CreateTaskDto } from './dto/create-task.dto';

const mockTaskRepository = () => ({
  getTasks: jest.fn(),
  createTask: jest.fn(),
  findOneBy: jest.fn(),
  delete: jest.fn(),
  save: jest.fn(),
});

type MockTaskRepository = ReturnType<typeof mockTaskRepository>;

const makeTask = (overrides: Partial<Task> = {}): Task =>
  Object.assign(new Task(), {
    id: 1,
    title: 'Write tests',
    description: 'Cover TasksService',
    status: TaskStatus.OPEN,
    ...overrides,
  });

describe('TasksService', () => {
  let service: TasksService;
  let repository: MockTaskRepository;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: TaskRepository, useFactory: mockTaskRepository },
      ],
    }).compile();

    service = moduleRef.get(TasksService);
    repository = moduleRef.get(TaskRepository);
  });

  describe('getTasks', () => {
    it('returns the tasks the repository finds for the filter', async () => {
      const filter: GetTasksFilterDto = {
        status: TaskStatus.OPEN,
        search: 'tests',
      };
      const tasks = [makeTask()];
      repository.getTasks.mockResolvedValue(tasks);

      await expect(service.getTasks(filter)).resolves.toBe(tasks);
      expect(repository.getTasks).toHaveBeenCalledWith(filter);
    });
  });

  describe('getTaskById', () => {
    it('looks the task up by id with findOneBy and returns it', async () => {
      const task = makeTask({ id: 7 });
      repository.findOneBy.mockResolvedValue(task);

      await expect(service.getTaskById(7)).resolves.toBe(task);
      expect(repository.findOneBy).toHaveBeenCalledWith({ id: 7 });
    });

    it('throws NotFoundException when no task has that id', async () => {
      repository.findOneBy.mockResolvedValue(null);

      await expect(service.getTaskById(42)).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });

  describe('createTask', () => {
    it('delegates to the repository and returns the created task', async () => {
      const dto: CreateTaskDto = { title: 'New', description: 'Task' };
      const created = makeTask({ title: 'New', description: 'Task' });
      repository.createTask.mockResolvedValue(created);

      await expect(service.createTask(dto)).resolves.toBe(created);
      expect(repository.createTask).toHaveBeenCalledWith(dto);
    });
  });

  describe('deleteTask', () => {
    it('deletes the task by id', async () => {
      repository.delete.mockResolvedValue({ affected: 1, raw: [] });

      await expect(service.deleteTask(3)).resolves.toBeUndefined();
      expect(repository.delete).toHaveBeenCalledWith(3);
    });

    it('throws NotFoundException when nothing was deleted', async () => {
      repository.delete.mockResolvedValue({ affected: 0, raw: [] });

      await expect(service.deleteTask(3)).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });

  describe('updateTaskStatus', () => {
    it('saves the task with the new status through the repository', async () => {
      const task = makeTask({ id: 5 });
      repository.findOneBy.mockResolvedValue(task);
      repository.save.mockImplementation(async (t: Task) => t);

      const updated = await service.updateTaskStatus(5, TaskStatus.DONE);

      expect(updated.status).toBe(TaskStatus.DONE);
      expect(repository.findOneBy).toHaveBeenCalledWith({ id: 5 });
      expect(repository.save).toHaveBeenCalledWith(
        expect.objectContaining({ id: 5, status: TaskStatus.DONE }),
      );
    });

    it('throws NotFoundException and saves nothing for an unknown id', async () => {
      repository.findOneBy.mockResolvedValue(null);

      await expect(
        service.updateTaskStatus(9, TaskStatus.DONE),
      ).rejects.toBeInstanceOf(NotFoundException);
      expect(repository.save).not.toHaveBeenCalled();
    });
  });
});
