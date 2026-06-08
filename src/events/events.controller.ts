import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('events')
@Controller('api/v1/events')
export class EventsController {}
