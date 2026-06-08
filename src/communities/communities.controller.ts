import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('communities')
@Controller('api/v1/communities')
export class CommunitiesController {}
