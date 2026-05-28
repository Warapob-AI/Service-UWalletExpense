import { Controller, Post, Body } from '@nestjs/common';
import { UWEExpDebtPeriodManagementService } from 'src/enterprise/service/UWEExpense/UWEExpenseExpDebtPeriodManagement.service';
import { UWEExpDebtPeriodManagementEntity } from '../../entity/UWEExpense/UWEExpenseExpDebtPeriodManagement.entity';
import { UWEApiPath } from '../../components/environment/UWEApi.path';
import { UWETableEntity } from 'src/enterprise/entity/UWETable/UWETable.entity';

@Controller(`${UWEApiPath.UWEEXPENSE}/exp-debt-period-management`)
export class UWEExpDebtPeriodManagementController {
	constructor(
		private readonly debtPeriodService: UWEExpDebtPeriodManagementService
	) {}

	@Post('create-debt-period')
	public async createDebtPeriod(@Body() body: UWEExpDebtPeriodManagementEntity[]) {
		return this.debtPeriodService.createDebtPeriod(body);
	}

	@Post('update-debt-period')
	public async updateDebtPeriod(@Body() body: UWEExpDebtPeriodManagementEntity) {
		return this.debtPeriodService.updateDebtPeriod(body);
	}

	@Post('delete-debt-period')
	public async deleteDebtPeriod(@Body() body: UWEExpDebtPeriodManagementEntity) {
		return this.debtPeriodService.deleteDebtPeriod(body);
	}

	@Post('delete-by-debt-puid')
	public async deleteByDebtPuid(@Body() body: { debt_puid_management: string }) {
		return this.debtPeriodService.deleteByDebtPuid(body.debt_puid_management);
	}

	@Post('select-debt-period')
	public async selectDebtPeriod(@Body() body: UWETableEntity) {
		return this.debtPeriodService.selectDebtPeriod(body);
	}
}