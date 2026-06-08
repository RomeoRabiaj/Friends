import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('ai')
@Controller('api/v1/ai')
export class AiController {}
