import { Test } from '@nestjs/testing';
import { FilmsService } from './films.service';
import { AppRepository } from '@/repository/app.repository';
import { NotFoundException } from '@nestjs/common';
import { Film } from '@/entity/film';
import { Schedule } from '@/entity/schedule.entity';

describe('FilmsService', () => {
  let service: FilmsService;

  const mockRepo = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [FilmsService, { provide: AppRepository, useValue: mockRepo }],
    }).compile();

    service = module.get(FilmsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('должен вызывать repo.findAll() при вызове findAll()', async () => {
    const expected: Film[] = [
      {
        id: '1',
        title: 'Matrix',
        rating: 5,
        director: 'Lana Wachowski',
        tags: [],
        image: '',
        cover: '',
        about: '',
        description: '',
        schedule: []
      }
    ];
    mockRepo.findAll.mockResolvedValue(expected);

    const result = await service.findAll();

    expect(mockRepo.findAll).toHaveBeenCalledTimes(1);
    expect(result).toEqual(expected);
  });

  it('должен выбрасывать NotFoundException, если фильм не найден при вызове save()', async () => {
    const nonExistingFilm: Film = {
      id: '999',
      title: 'Unknown',
      rating: 0,
      director: '',
      tags: [],
      image: '',
      cover: '',
      about: '',
      description: '',
      schedule: []
    };
    mockRepo.findOne.mockResolvedValue(null);

    await expect(service.save(nonExistingFilm)).rejects.toThrow(
      NotFoundException,
    );
    expect(mockRepo.findOne).toHaveBeenCalledWith('999');
  });

  it('должен обновлять фильм при успешном сохранении', async () => {
  const mockFilm: Film = {
    id: '1',
    title: 'Existing Film',
    rating: 7,
    director: 'Director',
    tags: [],
    image: '',
    cover: '',
    about: '',
    description: '',
    schedule: []
  };

  const mockSchedule: Schedule = {
    id: 'sch-1',
    daytime: '10:00',
    hall: 1,
    rows: 10,
    seats: 15,
    price: 0,
    taken: [],
    film: mockFilm
  };

  const existingFilm: Film = {
    id: '1',
    ...mockFilm
  };

  const updatedFilm: Film = {
    ...existingFilm,
    schedule: [mockSchedule]
  };

  mockRepo.findOne.mockResolvedValue(existingFilm);
  mockRepo.update.mockResolvedValue({ ...existingFilm, schedule: [mockSchedule] });

  const result = await service.save(updatedFilm);

  expect(mockRepo.findOne).toHaveBeenCalledWith('1');
  expect(mockRepo.update).toHaveBeenCalledWith(
    '1',
    expect.objectContaining({
      schedule: expect.arrayContaining([
        expect.objectContaining({
          id: 'sch-1',
          daytime: '10:00'
        })
      ])
    })
  );
  expect(result.schedule).toEqual([mockSchedule]);
});
});
