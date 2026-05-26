import { Injectable } from '@nestjs/common';
import { UWESelectService } from '../../components/service/UWE.select.service';
import { UWEInsertService } from '../../components/service/UWE.insert.service';
import { UWEAuthAhRoleIdEntity } from '../../entity/UWEAuth/UWEAuthAhRoleId.entity';
import { SQL_select_role } from './sql/select/SQL_select_role';
import { UWETableEntity } from 'src/enterprise/entity/UWETable/UWETable.entity';
import { DataSource } from 'typeorm';
import { paginateQuery } from '../UWEPaginate.service';
import { UWEAuthAhUserIdService } from './UWEAuthAhUserId.service';
import { UWEAuthAhUserIdEntity } from 'src/enterprise/entity/UWEAuth/UWEAuthAhUserId.entity';

@Injectable()
export class UWEAuthAhRoleIdService {
  private readonly I_aliasAhRoleId = 'I_aliasAhRoleId';
  private readonly I_aliasAhUserId = 'I_aliasAhUserId';

  constructor(
    private readonly uweSelectService: UWESelectService,
    private readonly uweInsertService: UWEInsertService,
    private readonly dataSource: DataSource,
    private readonly uweAuthAhUserIdService: UWEAuthAhUserIdService,
  ) {}

  public async selectRoleList(payload: UWETableEntity): Promise<{ data: any[]; total: number }> {
    let query = SQL_select_role;
    const parameters: any[] = [];
    let paramIndex = 1;

    if (payload.search) {
      const searchObj = typeof payload.search === 'string' ? JSON.parse(payload.search) : payload.search;
      const searchValue = searchObj.search_value;
      const role_status = searchObj.role_status;

      if (searchValue) {
        query += ` AND (
          ${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_NAME_EN} ILIKE $${paramIndex} OR 
          ${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_NAME_TH} ILIKE $${paramIndex} OR 
          ${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_DESCRIPTION} ILIKE $${paramIndex}
        )`;
        parameters.push(`%${searchValue}%`);
        paramIndex++;
      }

			if (searchObj.user_name) {
				query += ` AND (
          EXISTS (
            SELECT 1 
            FROM "UWEAUTH".ah_user_id u
            INNER JOIN "UWEAUTH".ah_role_id r ON u.user_role = r.role_id
            WHERE u.user_name = $${paramIndex} AND r.role_admin = 'Y'
          )
          OR 
          ${this.I_aliasAhRoleId}.role_id IN (
            SELECT user_role 
            FROM "UWEAUTH".ah_user_id 
            WHERE user_name = $${paramIndex}
          )
        )`;
				parameters.push(searchObj.user_name);
				paramIndex++;
			}

      if (role_status) {
        query += ` AND ${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_STATUS} = $${paramIndex}`;
        parameters.push(role_status);
        paramIndex++;
      }
    }

    return await paginateQuery(this.dataSource, query, parameters, paramIndex, payload, (column) => this.getOrderByColumn(column));
  }

  public async getRoleById(payload: UWEAuthAhRoleIdEntity): Promise<UWEAuthAhRoleIdEntity | null> {
    const condition = new UWEAuthAhRoleIdEntity();
    condition.role_id = payload.role_id;
    return this.uweSelectService.selectFindOne(UWEAuthAhRoleIdEntity, condition);
  }

  public async createRole(payload: UWEAuthAhRoleIdEntity): Promise<void> {
    await this.uweInsertService.insert(UWEAuthAhRoleIdEntity, payload);
  }

  public async updateRole(payload: UWEAuthAhRoleIdEntity): Promise<void> {
    const isDuplicated = await this.checkDuplicatedRoleForUpdate(payload);
    if (isDuplicated > 0) {
      throw new Error('Role name (EN) or Role name (TH) already exists.');
    }
    const role = this.mapperRole(payload) as UWEAuthAhRoleIdEntity;
    await this.dataSource.manager.update(UWEAuthAhRoleIdEntity, { role_id: payload.role_id }, role);
  }

	public async deleteRole(payload: UWEAuthAhRoleIdEntity): Promise<void> {
		await this.dataSource.manager.transaction(async (manager) => {
			await manager.delete(UWEAuthAhRoleIdEntity, { role_id: payload.role_id });
			await manager
				.createQueryBuilder()
				.update(UWEAuthAhUserIdEntity)
				.set({ user_role: () => 'NULL' })
				.where('user_role = :user_role', { user_role: payload.role_id })
				.execute();
		});
	}

  public async checkDuplicatedRole(payload: UWEAuthAhRoleIdEntity): Promise<number> {
    const conditionEn = new UWEAuthAhRoleIdEntity();
    conditionEn.role_name_en = payload.role_name_en;

    const conditionTh = new UWEAuthAhRoleIdEntity();
    conditionTh.role_name_th = payload.role_name_th;

    const [dupEn, dupTh] = await Promise.all([
      this.uweSelectService.selectCountFindOne(UWEAuthAhRoleIdEntity, conditionEn),
      this.uweSelectService.selectCountFindOne(UWEAuthAhRoleIdEntity, conditionTh),
    ]);

    return dupEn + dupTh;
  }

  public async checkDuplicatedRoleForUpdate(payload: UWEAuthAhRoleIdEntity): Promise<number> {
    const conditionEn = new UWEAuthAhRoleIdEntity();
    conditionEn.role_name_en = payload.role_name_en;

    const conditionTh = new UWEAuthAhRoleIdEntity();
    conditionTh.role_name_th = payload.role_name_th;

    const [dupEn, dupTh] = await Promise.all([
      this.uweSelectService.selectCountFindOne(UWEAuthAhRoleIdEntity, conditionEn),
      this.uweSelectService.selectCountFindOne(UWEAuthAhRoleIdEntity, conditionTh),
    ]);

    return (dupEn > 1 || dupTh > 1) ? 1 : 0;
  }

  private mapperRole(payload: UWEAuthAhRoleIdEntity): Partial<UWEAuthAhRoleIdEntity> {
    const role = new UWEAuthAhRoleIdEntity();
    role.role_name_en = payload.role_name_en;
    role.role_name_th = payload.role_name_th;
    role.role_description = payload.role_description;
    role.role_can_see_setting = payload.role_can_see_setting;
    role.role_can_see_expense = payload.role_can_see_expense;
    role.role_can_see_report = payload.role_can_see_report;
    role.role_can_see_history = payload.role_can_see_history;
    role.role_admin = payload.role_admin;
    role.role_status = payload.role_status;
    role.role_modify_by = payload.role_modify_by;
    role.role_modify_dt = payload.role_modify_dt;
    return role;
  }

  private getOrderByColumn(columnFromFrontend: string): string {
    switch (columnFromFrontend) {
      case 'role_create_by': return `${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_CREATE_BY}`;
      case 'role_create_dt': return `${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_CREATE_DT}`;
      case 'role_modify_by': return `${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_MODIFY_BY}`;
      case 'role_modify_dt': return `${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_MODIFY_DT}`;
      case 'role_name_en': return `${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_NAME_EN}`;
      case 'role_name_th': return `${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_NAME_TH}`;
      case 'role_description': return `${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_DESCRIPTION}`;
      case 'role_can_see_setting': return `${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_CAN_SEE_SETTING}`;
      case 'role_can_see_expense': return `${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_CAN_SEE_EXPENSE}`;
      case 'role_can_see_report': return `${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_CAN_SEE_REPORT}`;
      case 'role_can_see_history': return `${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_CAN_SEE_HISTORY}`;
      default: return `${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_CREATE_DT}`;
    }
  }
}