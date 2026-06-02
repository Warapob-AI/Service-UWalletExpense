import { Controller, Post, Body } from '@nestjs/common';
import { UWEExpDebtManagementService } from '../../service/UWEExpense/UWEExpenseExpDebtManagement.service';
import { UWEExpDebtManagementEntity } from '../../entity/UWEExpense/UWEExpenseExpDebtManagement.entity';
import { UWEApiPath } from '../../components/environment/UWEApi.path';
import { UWETableEntity } from 'src/enterprise/entity/UWETable/UWETable.entity';

@Controller(`${UWEApiPath.UWEEXPENSE}/exp-debt-management`)
export class UWEExpDebtManagementController {
  constructor(
    private readonly debtService: UWEExpDebtManagementService
  ) {}

  @Post('create-debt')
  public async createDebt(@Body() body: UWEExpDebtManagementEntity) {
    return this.debtService.createDebt(body);
  }

  @Post('update-debt')
  public async updateDebt(@Body() body: UWEExpDebtManagementEntity) {
    return this.debtService.updateDebt(body);
  }

  @Post('delete-debt')
  public async deleteDebt(@Body() body: UWEExpDebtManagementEntity) {
    return this.debtService.deleteDebt(body);
  }

  @Post('select-debt')
  public async selectDebt(@Body() body: UWEExpDebtManagementEntity) {
    return this.debtService.selectDebt(body);
  }
	
  @Post('select-for-table-debt-management')
  public async selectForTable(@Body() body: UWETableEntity) {
    return this.debtService.selectForTable(body);
  }
	
}