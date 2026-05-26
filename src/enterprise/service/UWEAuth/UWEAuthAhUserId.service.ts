import { Injectable } from '@nestjs/common';
import { UWEInsertService } from '../../components/service/UWE.insert.service';
import { UWESelectService } from '../../components/service/UWE.select.service';
import { UWEAuthAhUserIdEntity } from '../../entity/UWEAuth/UWEAuthAhUserId.entity';
import { UWEAuthAhRoleIdEntity } from '../../entity/UWEAuth/UWEAuthAhRoleId.entity';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { SQL_select_user } from './sql/select/SQL_select_user';
import { DataSource } from 'typeorm';
import { UWETableEntity } from 'src/enterprise/entity/UWETable/UWETable.entity';
import { paginateQuery } from '../UWEPaginate.service';

@Injectable()
export class UWEAuthAhUserIdService {
	// Property 
	private saltRounds: number = 10;
	private I_aliasAhUserId: string = 'I_aliasAhUserId';
	private I_aliasAhRoleId: string = 'I_aliasAhRoleId';

  constructor(
    private readonly uweInsertService: UWEInsertService,
    private readonly uweSelectService: UWESelectService,
		private readonly dataSource: DataSource,
  ) {}

	public async createNewUser(payload: UWEAuthAhUserIdEntity): Promise<void> {
    const user = this.mapperUser(payload) as UWEAuthAhUserIdEntity;
    user.user_password = await bcrypt.hash(user.user_password!, this.saltRounds);
    await this.uweInsertService.insert(UWEAuthAhUserIdEntity, user);
  }

  public async checkDuplicatedUser(payload: UWEAuthAhUserIdEntity): Promise<number> {
    const user = new UWEAuthAhUserIdEntity() as UWEAuthAhUserIdEntity;
    user.user_name = payload.user_name;
    return await this.uweSelectService.selectCountFindOne(UWEAuthAhUserIdEntity, user);
  }

	public async loginUser(payload: UWEAuthAhUserIdEntity): Promise<{ access_token: string } | false> {
		const result = await this.dataSource.query(
			`${SQL_select_user} AND ${this.I_aliasAhUserId}.user_name = $1`,
			[payload.user_name]
		);

		const userSelect = result[0];
		if (!userSelect) return false;

		const isMatch = await bcrypt.compare(payload.user_password!, userSelect.user_password!);
		if (!isMatch) return false;

		if (userSelect.user_status === 'I') return false;

		const access_token = jwt.sign(
			{
				uwe_puid: userSelect.uwe_puid,
				user_name: userSelect.user_name,
			},
			process.env.JWT_SECRET!,
			{ expiresIn: '1h' }
		);

		return {
			user_name: userSelect.user_name,
			user_firstname: userSelect.user_firstname,
			user_lastname: userSelect.user_lastname,
			user_role: userSelect.user_role,
			role_admin: userSelect.role_admin,
			access_token: access_token,
		} as any;
	}

	public async updateUser(payload: UWEAuthAhUserIdEntity): Promise<void> {
		const user = this.mapperUser(payload) as UWEAuthAhUserIdEntity;
		if (payload.user_password) {
			user.user_password = await bcrypt.hash(user.user_password!, this.saltRounds);
		} else {
			delete user.user_password;
		}
		await this.dataSource.manager.update(UWEAuthAhUserIdEntity, { user_name: payload.user_name }, user);
	}

	public async deleteUser(payload: UWEAuthAhUserIdEntity): Promise<void> {
		await this.dataSource.manager.delete(UWEAuthAhUserIdEntity, { user_name: payload.user_name });
	}

	public async selectUser(payload: UWETableEntity): Promise<{ data: any[]; total: number }> { 
    let query = SQL_select_user;
    const parameters: any[] = [];
    let paramIndex = 1;

    if (payload.search) {
      const searchObj = typeof payload.search === 'string' ? JSON.parse(payload.search) : payload.search;
      const searchValue = searchObj.search_value; 
      const user_status = searchObj.user_status; 

      if (searchValue) {
        query += ` AND (
          ${this.I_aliasAhUserId}.${UWEAuthAhUserIdEntity.USER_NAME} ILIKE $${paramIndex} OR 
          ${this.I_aliasAhUserId}.${UWEAuthAhUserIdEntity.USER_FIRSTNAME} ILIKE $${paramIndex} OR 
          ${this.I_aliasAhUserId}.${UWEAuthAhUserIdEntity.USER_LASTNAME} ILIKE $${paramIndex}
        )`;
        
        parameters.push(`%${searchValue}%`);
        paramIndex++;
      }

			if (user_status) {
				query += ` AND ${this.I_aliasAhUserId}.${UWEAuthAhUserIdEntity.USER_STATUS} = $${paramIndex}`;
				parameters.push(user_status);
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

  public mapperUser(payload: UWEAuthAhUserIdEntity): UWEAuthAhUserIdEntity {
    const entity = new UWEAuthAhUserIdEntity() as UWEAuthAhUserIdEntity;
		entity.user_create_by = payload.user_create_by;
		entity.user_create_dt = payload.user_create_dt;
		entity.user_modify_by = payload.user_modify_by;
		entity.user_modify_dt = payload.user_modify_dt;
    entity.user_name = payload.user_name;
    entity.user_password = payload.user_password;
    entity.user_firstname = payload.user_firstname;
    entity.user_lastname = payload.user_lastname;
    entity.user_email = payload.user_email;
    entity.user_salary = payload.user_salary;
    entity.user_role = payload.user_role;
    entity.user_status = payload.user_status || 'A';
    return entity;
  }

	private getOrderByColumn(columnFromFrontend: string): string {
  switch (columnFromFrontend) {
		case 'user_create_by':
      return `${this.I_aliasAhUserId}.${UWEAuthAhUserIdEntity.USER_CREATE_BY}`;
		
		case 'user_create_dt':
			return `${this.I_aliasAhUserId}.${UWEAuthAhUserIdEntity.USER_CREATE_DT}`;

		case 'user_modify_by':
      return `${this.I_aliasAhUserId}.${UWEAuthAhUserIdEntity.USER_MODIFY_BY}`;
		
		case 'user_modify_dt':
			return `${this.I_aliasAhUserId}.${UWEAuthAhUserIdEntity.USER_MODIFY_DT}`;

		case 'user_name':
      return `${this.I_aliasAhUserId}.${UWEAuthAhUserIdEntity.USER_NAME}`;

    case 'user_firstname':
      return `${this.I_aliasAhUserId}.${UWEAuthAhUserIdEntity.USER_FIRSTNAME}`;

		case 'user_lastname':
      return `${this.I_aliasAhUserId}.${UWEAuthAhUserIdEntity.USER_LASTNAME}`;
		
		case 'user_salary':
      return `${this.I_aliasAhUserId}.${UWEAuthAhUserIdEntity.USER_SALARY}`;

		case 'user_status':
      return `${this.I_aliasAhUserId}.${UWEAuthAhUserIdEntity.USER_STATUS}`;

    case 'role_name_en':
      return `${this.I_aliasAhRoleId}.${UWEAuthAhRoleIdEntity.ROLE_NAME_EN}`;

    default:
      return `${this.I_aliasAhRoleId}.${UWEAuthAhUserIdEntity.USER_CREATE_DT}`;
  }
}

}