import { Controller, Post, Body } from '@nestjs/common';
import { UWEApproveDebtPeriodManagementService } from 'src/enterprise/service/UWEApprove/UWEApproveAppDebtPeriodManagement.service';
import { UWEApproveDebtPeriodManagementEntity } from '../../entity/UWEApprove/UWEApproveAppDebtPeriodManagement.entity';
import { UWEApiPath } from '../../components/environment/UWEApi.path';

@Controller(`${UWEApiPath.UWEAPPROVE}/approve-debt-period-management`)
export class UWEApproveDebtPeriodManagementController {
  constructor(
    private readonly approveService: UWEApproveDebtPeriodManagementService,
  ) {}

  @Post('insert')
  public async insertApprove(@Body() body: UWEApproveDebtPeriodManagementEntity): Promise<UWEApproveDebtPeriodManagementEntity | UWEApproveDebtPeriodManagementEntity[]> {
    return this.approveService.insertApprove(body);
  }
	
}