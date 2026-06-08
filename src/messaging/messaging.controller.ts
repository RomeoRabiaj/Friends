import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('messaging')
@Controller('api/v1/messaging')
export class MessagingController {}
