import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { Film } from '@/entity/film';
import { FilmsModule } from '@/films/films.module';
import { Schedule } from '@/entity/schedule.entity';
@Module({
  imports: [TypeOrmModule.forFeature([Film, Schedule]), FilmsModule],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderModule {}
