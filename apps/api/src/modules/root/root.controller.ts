import { SimpleApiResponse } from '@bac/contracts/types/api/SimpleApiResponse.dto';
import { Request, Response } from 'express';
import { HealthzResponseDto } from './schemas/healthzResponse.dto';

export class RootController {
  getHealth = async (_: Request, res: Response<SimpleApiResponse>) => {
    res.json({ message: 'i feel good !' });
  };

  getHealthz = async (_: Request, res: Response<HealthzResponseDto>) => {
    res.json({
      success: true,
      message: 'i feel good !',
      timestamp: new Date(),
      uptime: process.uptime(),
      memoryUsage: process.memoryUsage(),
    });
  };
}
