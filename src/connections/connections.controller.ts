import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('connections')
@Controller('api/v1/connections')
export class ConnectionsController {}
