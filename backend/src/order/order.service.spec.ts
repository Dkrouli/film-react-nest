import { Test } from '@nestjs/testing';
import { OrderService } from './order.service';
import { FilmsService } from '@/films/films.service';
import { CreateOrderDto } from './dto/order.dto';
import { Film } from '@/entity/film';

describe('OrderService', () => {
  let service: OrderService;

  const mockFilmsService = {
    findAll: jest.fn(),
    findById: jest.fn(),
    findSchedule: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    update: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        OrderService,
        { provide: FilmsService, useValue: mockFilmsService },
      ],
    }).compile();

    service = module.get(OrderService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('должен проверить фильм через FilmsService и сохранить обновлённый фильм при создании заказа', async () => {
    const dto: CreateOrderDto = {
      customerName: 'Test User',
      filmId: '1',
      sessionId: 'sess-1',
      seats: ['A1'],
      ticketsCount: 1,
    };

    const film: Film = {
      id: '1',
      title: 'Test Film',
      rating: 7,
      director: 'Director',
      tags: [],
      image: '',
      cover: '',
      about: '',
      description: '',
      schedule: [
        {
          id: 'sess-1',
          daytime: '10:00',
          hall: 1,
          rows: 10,
          seats: 15,
          price: 0,
          taken: [],
        },
      ],
    };

    mockFilmsService.findById.mockResolvedValue(film);
    mockFilmsService.save.mockResolvedValue(film);

    const result = await service.createOrder(dto);

    expect(result.status).toBe('success');
    expect(result.orderId).toBeDefined();
    expect(mockFilmsService.findById).toHaveBeenCalledWith('1');
    expect(mockFilmsService.save).toHaveBeenCalledTimes(1);
  });

  it('должен вернуть ошибку, если фильм не найден', async () => {
    const dto: CreateOrderDto = {
      customerName: 'Test User',
      filmId: '999',
      sessionId: 'sess-1',
      seats: ['A1'],
      ticketsCount: 1,
    };

    mockFilmsService.findById.mockResolvedValue(null);

    const result = await service.createOrder(dto);

    expect(result.status).toBe('error');
    expect(result.message).toBe('Фильм не найден');
    expect(mockFilmsService.save).not.toHaveBeenCalled();
  });
});
