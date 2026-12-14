import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFilmDto } from './dto/films.dto';
import { Film } from '@/entity/film';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Schedule } from '@/entity/schedule.entity';

@Injectable()
export class FilmsService {
  constructor(
    @InjectRepository(Film) private readonly repo: Repository<Film>
  ) {}

  async create(dto: CreateFilmDto) {
    const film = this.repo.create(dto);
    return this.repo.save(film);
  }

  async findAll(): Promise<Film[]> {
    return this.repo.find();
  }

  async findById(id: string): Promise<Film | null> {
    return this.repo.findOne({
      where: { id },
      relations: ['schedule']
    });
  }

  async save(film: Film): Promise<Film> {
    console.log('Попытка сохранить фильм с id:', film.id);

    const existingFilm = await this.repo.findOne({ where: { id: film.id } });

    if (!existingFilm) {
      throw new NotFoundException(`Фильм с ID ${film.id} не найден для обновления`);
    }

    Object.assign(existingFilm, {
      title: film.title,
      rating: film.rating,
      director: film.director,
      tags: film.tags,
      image: film.image,
      cover: film.cover,
      about: film.about,
      description: film.description,
      schedule: film.schedule
    });

    return this.repo.save(existingFilm);
  }

  async findSchedule(id: string): Promise<Schedule[] | null> {
    const film = await this.findById(id);
    if (!film) return null;
    return film.schedule; 
  } 
}