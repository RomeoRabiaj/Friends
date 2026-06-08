import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('skills')
@Controller('api/v1/skills')
export class SkillsController {}
