import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { UWEInsertService } from '../../components/service/UWE.insert.service';
import { UWEExpDebtManagementEntity } from '../../entity/UWEExpense/UWEExpenseExpDebtManagement.entity';
import { UWETableEntity } from 'src/enterprise/entity/UWETable/UWETable.entity';
import { paginateQuery } from '../UWEPaginate.service';
import { SQL_select_debt } from './sql/select/SQL_select_debt';

@Injectable()
export class UWEExpDebtManagementService {
  private I_aliasExpDebt: string = 'I_aliasExpDebt';

  constructor(
    private readonly uweInsertService: UWEInsertService,
    private readonly dataSource: DataSource,
  ) {}

  public async createDebt(payload: UWEExpDebtManagementEntity): Promise<UWEExpDebtManagementEntity | UWEExpDebtManagementEntity[]> {
    const entity = this.mapper(payload);

		entity.debt_balance = parseFloat((Number(payload.debt_principal!) + Number(payload.debt_fee!)).toFixed(2));
    const result = await this.uweInsertService.insertWithResponse(UWEExpDebtManagementEntity, entity);
    return result ? result : entity;
  }

  public async updateDebt(payload: UWEExpDebtManagementEntity): Promise<void> {
    const entity = this.mapper(payload);
    await this.dataSource.manager.update(
      UWEExpDebtManagementEntity,
      { uwe_puid: payload.uwe_puid },
      entity
    );
  }

  public async deleteDebt(payload: UWEExpDebtManagementEntity): Promise<void> {
    await this.dataSource.manager.delete(
      UWEExpDebtManagementEntity,
      { uwe_puid: payload.uwe_puid }
    );
  }

	public async selectDebt(payload: UWEExpDebtManagementEntity): Promise<{ data: any[]; total: number }> {
    let query = SQL_select_debt;
    const parameters: any[] = [];
    let paramIndex = 1;

		if (payload.uwe_puid) {
			query += ` AND ${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.UWE_PUID} = $${paramIndex}`;
			parameters.push(payload.uwe_puid);
			paramIndex++;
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

  public async selectForTable(payload: UWETableEntity): Promise<{ data: any[]; total: number }> {
    let query = SQL_select_debt;
    const parameters: any[] = [];
    let paramIndex = 1;

    if (payload.search) {
      const searchObj = typeof payload.search === 'string' ? JSON.parse(payload.search) : payload.search;
      const searchValue  = searchObj.search_value;
      const username  = searchObj.user_name;
      const debtStatus   = searchObj.debt_status;

      if (searchValue) {
        query += ` AND (
          ${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_NAME} ILIKE $${paramIndex} OR
          ${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_DESCRIPTION} ILIKE $${paramIndex}
        )`;
        parameters.push(`%${searchValue}%`);
        paramIndex++;
      }

			if (username) {
        query += ` AND ${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_USER_NAME} = $${paramIndex}`;
        parameters.push(username);
        paramIndex++;
      }

      if (debtStatus) {
        query += ` AND ${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_STATUS} = $${paramIndex}`;
        parameters.push(debtStatus);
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

  private mapper(payload: UWEExpDebtManagementEntity): UWEExpDebtManagementEntity {
    const entity = new UWEExpDebtManagementEntity();
    entity.debt_create_by     = payload.debt_create_by;
    entity.debt_create_dt     = payload.debt_create_dt;
    entity.debt_modify_by     = payload.debt_modify_by;
    entity.debt_modify_dt     = payload.debt_modify_dt;
    entity.debt_name          = payload.debt_name;
    entity.debt_type          = payload.debt_type;
    entity.debt_description   = payload.debt_description;
    entity.debt_principal     = payload.debt_principal;
    entity.debt_interest_year = payload.debt_interest_year;
    entity.debt_fee           = payload.debt_fee;
    entity.debt_start_date    = payload.debt_start_date;
    entity.debt_end_date      = payload.debt_end_date;
    entity.debt_ins_total     = payload.debt_ins_total;
    entity.debt_ins_amt       = payload.debt_ins_amt;
    entity.debt_status        = payload.debt_status || 'P';
		entity.debt_ins_paid      = payload.debt_ins_paid;
		entity.debt_ins_total_all = payload.debt_ins_total_all;
		entity.debt_user_name     = payload.debt_user_name;
		entity.debt_balance       = payload.debt_balance;
    return entity;
  }

  private getOrderByColumn(column: string): string {
    const map: Record<string, string> = {
      debt_name:          `${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_NAME}`,
      debt_type:          `${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_TYPE}`,
      debt_principal:     `${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_PRINCIPAL}`,
      debt_interest_year: `${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_INTEREST_YEAR}`,
      debt_ins_amt:       `${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_INS_AMT}`,
      debt_ins_total:     `${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_INS_TOTAL}`,
      debt_start_date:    `${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_START_DATE}`,
      debt_end_date:      `${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_END_DATE}`,
      debt_status:        `${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_STATUS}`,
      debt_ins_paid:      `${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_INS_PAID}`,
      debt_ins_total_all: `${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_INS_TOTAL_ALL}`,
      debt_user_name:     `${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_USER_NAME}`,
    };
    return map[column] ?? `${this.I_aliasExpDebt}.${UWEExpDebtManagementEntity.DEBT_CREATE_DT}`;
  }
}