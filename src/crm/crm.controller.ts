import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('crm')
@Controller('api/v1/crm')
export class CrmController {}
