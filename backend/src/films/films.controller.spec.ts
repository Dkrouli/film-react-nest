import { Test } from '@nestjs/testing';
import { FilmsController } from './films.controller';
import { FilmsService } from './films.service';
import { NotFoundException } from '@nestjs/common';
import { Film } from '@/entity/film';
import { CreateFilmDto } from './dto/films.dto';

describe('FilmsController', () => {
  let controller: FilmsController;

  const mockService = {
    findAll: jest.fn(),
    findSchedule: jest.fn(),
    create: jest.fn(),
  };

  interface FilmTestDto {
    id: string;
    title: string;
  }

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [FilmsController],
      providers: [{ provide: FilmsService, useValue: mockService }],
    }).compile();

    controller = module.get(FilmsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('должен вызвать filmsService.findAll() и вернуть список фильмов', async () => {
    const expectedFilms: FilmTestDto[] = [{ id: '1', title: 'Matrix' }];

    mockService.findAll.mockResolvedValue(expectedFilms);

    const result = await controller.findAll();

    expect(mockService.findAll).toHaveBeenCalledTimes(1);
    expect(result).toEqual(expectedFilms);
  });

  it('должен выбросить NotFoundException, если film не найден в getSchedule', async () => {
    mockService.findSchedule.mockResolvedValue(null);

    await expect(controller.getSchedule('999')).rejects.toThrow(
      NotFoundException,
    );
    expect(mockService.findSchedule).toHaveBeenCalledWith('999');
  });

  it('должен вызвать filmsService.create() с DTO', async () => {
    const dto: CreateFilmDto = {
      title: 'New Film',
      rating: 8,
      director: 'Unknown',
      tags: ['action'],
      durationMinutes: 120,
      release_date: '2024-01-01',
    };

    const createdFilm: Film = {
      id: '2',
      title: 'New Film',
      rating: 8,
      director: 'Unknown',
      tags: ['action'],
      image: '',
      cover: '',
      about: '',
      description: '',
      schedule: [],
    };

    mockService.create.mockResolvedValue(createdFilm);

    const result = await controller.create(dto);

    expect(mockService.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual(createdFilm);
  });
});
