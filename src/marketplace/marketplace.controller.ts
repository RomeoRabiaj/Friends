import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('marketplace')
@Controller('api/v1/marketplace')
export class MarketplaceController {}
