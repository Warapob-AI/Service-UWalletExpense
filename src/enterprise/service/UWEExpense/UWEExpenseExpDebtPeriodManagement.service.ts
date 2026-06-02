import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { UWEInsertService } from '../../components/service/UWE.insert.service';
import { UWETableEntity } from 'src/enterprise/entity/UWETable/UWETable.entity';
import { paginateQuery } from '../UWEPaginate.service';
import { UWEExpDebtPeriodManagementEntity } from 'src/enterprise/entity/UWEExpense/UWEExpenseExpDebtPeriodManagement.entity';
import { SQL_select_debt_period } from './sql/select/SQL_select_debt_period';

@Injectable()
export class UWEExpDebtPeriodManagementService {
	private I_aliasExpDebtPeriod: string = 'I_aliasExpDebtPeriod';

	constructor(
		private readonly uweInsertService: UWEInsertService,
		private readonly dataSource: DataSource,
	) {}

	public async createDebtPeriod(payload: UWEExpDebtPeriodManagementEntity[]): Promise<void> {
    const entities = payload.map(item => this.mapper(item));
    
    await this.uweInsertService.insert(UWEExpDebtPeriodManagementEntity, entities);
  }

	public async updateDebtPeriod(payload: UWEExpDebtPeriodManagementEntity): Promise<void> {
    const entity = this.mapper(payload);
    
    await this.dataSource.transaction(async (manager) => {
      await manager.update(
        UWEExpDebtPeriodManagementEntity,
        { uwe_puid: payload.uwe_puid },
        entity
      );

      if (payload.debt_puid_management) {
        const childRecords = await manager.find(UWEExpDebtPeriodManagementEntity, {
          where: { debt_puid_management: payload.debt_puid_management }
        });

        const totalAll = childRecords.reduce((sum, item) => sum + Number(item.debt_ins_amt || 0), 0);

        await manager.update(
          'exp_debt_management',
          { uwe_puid: payload.debt_puid_management },
          { debt_ins_total_all: totalAll }
        );
      }
    });
  }

	public async deleteDebtPeriod(payload: UWEExpDebtPeriodManagementEntity): Promise<void> {
		await this.dataSource.manager.delete(
			UWEExpDebtPeriodManagementEntity,
			{ uwe_puid: payload.uwe_puid }
		);
	}

	public async deleteByDebtPuid(debtPuid: string): Promise<void> {
		await this.dataSource.manager.delete(
			UWEExpDebtPeriodManagementEntity,
			{ debt_puid_management: debtPuid }
		);
	}

	public async selectDebtPeriod(payload: UWETableEntity): Promise<{ data: any[]; total: number }> {
    let query = SQL_select_debt_period;
    const parameters: any[] = [];
    let paramIndex = 1;

    if (payload.search) {
        const searchObj = typeof payload.search === 'string' ? JSON.parse(payload.search) : payload.search;
        const searchValue = searchObj.search_value;
        const username    = searchObj.user_name;
        const debtStatus  = searchObj.debt_status;
        const dueDateTo   = searchObj.debt_date_to;
        const dueDateFrom = searchObj.debt_date_from;

        if (searchValue) {
            query += ` AND (
                ${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_NAME} ILIKE $${paramIndex} OR
                ${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_DESCRIPTION} ILIKE $${paramIndex}
            )`;
            parameters.push(`%${searchValue}%`);
            paramIndex++;
        }

        if (username) {
            query += ` AND ${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_USER_NAME} = $${paramIndex}`;
            parameters.push(username);
            paramIndex++;
        }

        if (debtStatus) {
					if (debtStatus !== 'All') {
            query += ` AND ${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_STATUS} = $${paramIndex}`;
            parameters.push(debtStatus);
            paramIndex++;
					}
        } else {
            query += ` AND ${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_STATUS} = $${paramIndex}`;
            parameters.push('P');
            paramIndex++;
        }

        if (dueDateFrom) {
            query += ` AND DATE(${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_DUE_DATE}) >= DATE($${paramIndex})`;
            parameters.push(dueDateFrom);
            paramIndex++;
        }

        if (dueDateTo) {
            query += ` AND DATE(${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_DUE_DATE}) <= DATE($${paramIndex})`;
            parameters.push(dueDateTo);
            paramIndex++;
        }
    }

    return await paginateQuery(
        this.dataSource,
        query,
        parameters,
        paramIndex,
        payload,
        (column) => this.getOrderByColumn(column)
    );
	}

	private mapper(payload: UWEExpDebtPeriodManagementEntity): UWEExpDebtPeriodManagementEntity {
		const entity = new UWEExpDebtPeriodManagementEntity();
		entity.debt_create_by     = payload.debt_create_by;
		entity.debt_create_dt     = payload.debt_create_dt;
		entity.debt_modify_by     = payload.debt_modify_by;
		entity.debt_modify_dt     = payload.debt_modify_dt;
		entity.debt_name          = payload.debt_name;
		entity.debt_period        = payload.debt_period;
		entity.debt_type          = payload.debt_type;
		entity.debt_description   = payload.debt_description;
		entity.debt_ins_amt       = payload.debt_ins_amt;
		entity.debt_due_date      = payload.debt_due_date;
		entity.debt_status        = payload.debt_status || 'P';
		entity.debt_user_name     = payload.debt_user_name;
		entity.debt_puid_management = payload.debt_puid_management;
		entity.debt_puid_approve    = payload.debt_puid_approve;
		entity.debt_puid_io_file    = payload.debt_puid_io_file;
		return entity;
	}

private getOrderByColumn(column: string): string {
    const map: Record<string, string> = {
      debt_name:          `${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_NAME}`,
      debt_period:        `${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_PERIOD}`,
      debt_type:          `${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_TYPE}`,
      debt_description:   `${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_DESCRIPTION}`,
      debt_ins_amt:       `${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_INS_AMT}`,
      debt_due_date:      `${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_DUE_DATE}`,
      debt_status:        `${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_STATUS}`,
      debt_user_name:     `${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_USER_NAME}`,
      debt_puid_management: `${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_PUID_MANAGEMENT}`,
    };
    return map[column] ?? `${this.I_aliasExpDebtPeriod}.${UWEExpDebtPeriodManagementEntity.DEBT_CREATE_DT}`;
  }
}