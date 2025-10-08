import { Module } from '@nestjs/common';
import { CpuTaskService } from './cpu-task.service';

@Module({
  providers: [CpuTaskService],
  exports: [CpuTaskService],
})
export class CpuTaskModule {}