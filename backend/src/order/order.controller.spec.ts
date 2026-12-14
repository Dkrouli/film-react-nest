import { Test } from '@nestjs/testing';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/order.dto';

describe('OrderController', () => {
  let controller: OrderController;

  const mockService = {
    createOrder: jest.fn(),
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [OrderController],
      providers: [{ provide: OrderService, useValue: mockService }],
    }).compile();

    controller = module.get(OrderController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('должен передать DTO в service.createOrder и вернуть результат', async () => {
    const dto: CreateOrderDto = {
      customerName: 'Ivan Ivanov',
      ticketsCount: 2,
      filmId: '123',
      sessionId: 'sess-1',
      seats: ['A1', 'A2']
    };
    const expectedResponse = { id: 'ord-1', status: 'confirmed' };

    mockService.createOrder.mockResolvedValue(expectedResponse);

    const result = await controller.createOrder(dto);

    expect(mockService.createOrder).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expectedResponse);
  });
});
