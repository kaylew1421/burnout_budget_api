import { Controller, Post } from '@nestjs/common';

@Controller('plaid')
export class PlaidController {

  @Post('link-token')
  createLinkToken() {
    return { message: 'Create Plaid link token here' };
  }

  @Post('exchange-public-token')
  exchangePublicToken() {
    return { message: 'Exchange public token here' };
  }

  @Post('webhook')
  webhook() {
    return { message: 'Plaid webhook received' };
  }
}
