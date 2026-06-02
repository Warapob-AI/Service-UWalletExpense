import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { UWEInsertService } from '../../components/service/UWE.insert.service';
import { UWEApproveDebtPeriodManagementEntity } from 'src/enterprise/entity/UWEApprove/UWEApproveAppDebtPeriodManagement.entity';

@Injectable()
export class UWEApproveDebtPeriodManagementService {
  constructor(
    private readonly uweInsertService: UWEInsertService,
    private readonly dataSource: DataSource,
  ) {}

  public async insertApprove(payload: UWEApproveDebtPeriodManagementEntity): Promise<UWEApproveDebtPeriodManagementEntity | UWEApproveDebtPeriodManagementEntity[]> {
    const entity = this.mapper(payload);
    const result = await this.uweInsertService.insertWithResponse(UWEApproveDebtPeriodManagementEntity, [entity]);
    return result ? result : entity;
  }

  private mapper(payload: UWEApproveDebtPeriodManagementEntity): UWEApproveDebtPeriodManagementEntity {
    const entity = new UWEApproveDebtPeriodManagementEntity();
    entity.app_create_by    = payload.app_create_by;
		entity.app_create_dt    = payload.app_create_dt;
		entity.app_modify_by    = payload.app_modify_by;
		entity.app_modify_dt    = payload.app_modify_dt;
    return entity;
  }
}