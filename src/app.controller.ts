import { Controller, Get, Param, ParseIntPipe, Logger } from '@nestjs/common';
import { CpuTaskService } from './cpu-task/cpu-task.service';

@Controller('api')
export class AppController {
  private readonly logger = new Logger(AppController.name);

  constructor(private readonly cpuTaskService: CpuTaskService) {}

  @Get('sum/:n')
  async getSum(@Param('n', ParseIntPipe) n: number) {
    this.logger.log(`Received request to compute sum up to ${n}`);
    const result = await this.cpuTaskService.computeSum(n);
    return { input: n, sum: result, pid: process.pid };
  }

  @Get('hello')
  getHello() {
    return { message: 'Hello from NestJS!', pid: process.pid };
  }
}