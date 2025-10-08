import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { CpuTaskModule } from './cpu-task/cpu-task.module';

@Module({
  imports: [CpuTaskModule],
  controllers: [AppController],
})
export class AppModule {}