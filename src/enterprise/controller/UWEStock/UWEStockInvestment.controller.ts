import { Controller, Post, Body } from '@nestjs/common';
import { UWEStockInvestmentService } from '../../service/UWEStock/UWEStockInvestment.service';
import { UWEStockInvestmentEntity } from '../../entity/UWEStock/UWEStockInventment.entity';
import { UWEApiPath } from '../../components/environment/UWEApi.path';
import { UWETableEntity } from 'src/enterprise/entity/UWETable/UWETable.entity';

@Controller(`${UWEApiPath.UWESTOCK}/stock-investment`)
export class UWEStockInvestmentController {
  constructor(
    private readonly stockService: UWEStockInvestmentService,
  ) {}

  @Post('create-stock')
  public async createStock(@Body() body: UWEStockInvestmentEntity) {
    return this.stockService.createStock(body);
  }

  @Post('update-stock')
  public async updateStock(@Body() body: UWEStockInvestmentEntity) {
    return this.stockService.updateStock(body);
  }

  @Post('delete-stock')
  public async deleteStock(@Body() body: UWEStockInvestmentEntity) {
    return this.stockService.deleteStock(body);
  }

  @Post('select-stock')
  public async selectStock(@Body() body: UWEStockInvestmentEntity) {
    return this.stockService.selectStock(body);
  }

  @Post('select-for-table-stock-investment')
  public async selectForTable(@Body() body: UWETableEntity) {
    return this.stockService.selectForTable(body);
  }
}