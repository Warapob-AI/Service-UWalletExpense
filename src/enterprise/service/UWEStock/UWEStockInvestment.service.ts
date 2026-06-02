import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { UWEInsertService } from '../../components/service/UWE.insert.service';
import { UWEStockInvestmentEntity } from '../../entity/UWEStock/UWEStockInventment.entity';
import { UWETableEntity } from 'src/enterprise/entity/UWETable/UWETable.entity';
import { paginateQuery } from '../UWEPaginate.service';
import { SQL_select_stock_investment } from './sql/select/SQL_select_stock_investment';

@Injectable()
export class UWEStockInvestmentService {
  private readonly I_aliasStock: string = 'I_aliasStock';

  constructor(
    private readonly uweInsertService: UWEInsertService,
    private readonly dataSource: DataSource,
  ) {}

  public async createStock(payload: UWEStockInvestmentEntity): Promise<UWEStockInvestmentEntity> {
    const entity = this.mapper(payload);
		console.log('Creating stock with entity:', entity);
    const result = await this.uweInsertService.insertWithResponse(UWEStockInvestmentEntity, entity);
		console.log('Insert result:', result);
    return result ? result[0] : entity;
  }

  public async updateStock(payload: UWEStockInvestmentEntity): Promise<void> {
    const entity = this.mapper(payload);
    await this.dataSource.manager.update(
      UWEStockInvestmentEntity,
      { uwe_puid: payload.uwe_puid },
      entity,
    );
  }

  public async deleteStock(payload: UWEStockInvestmentEntity): Promise<void> {
    await this.dataSource.manager.delete(
      UWEStockInvestmentEntity,
      { uwe_puid: payload.uwe_puid },
    );
  }

  public async selectStock(payload: UWEStockInvestmentEntity): Promise<{ data: any[]; total: number }> {
    let query = SQL_select_stock_investment;
    const parameters: any[] = [];
    let paramIndex = 1;

    if (payload.uwe_puid) {
      query += ` AND ${this.I_aliasStock}.${UWEStockInvestmentEntity.UWE_PUID} = $${paramIndex}`;
      parameters.push(payload.uwe_puid);
      paramIndex++;
    }

    return await paginateQuery(
      this.dataSource,
      query,
      parameters,
      paramIndex,
      payload,
      (column) => this.getOrderByColumn(column),
    );
  }

  public async selectForTable(payload: UWETableEntity): Promise<{ data: any[]; total: number }> {
    let query = SQL_select_stock_investment;
    const parameters: any[] = [];
    let paramIndex = 1;

    if (payload.search) {
      const searchObj   = typeof payload.search === 'string' ? JSON.parse(payload.search) : payload.search;
      const searchValue = searchObj.search_value;
      const username    = searchObj.user_name;
      const stockStatus = searchObj.stock_status;

      if (searchValue) {
        query += ` AND (
          ${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_SYMBOL} ILIKE $${paramIndex} OR
          ${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_DESCRIPTION} ILIKE $${paramIndex}
        )`;
        parameters.push(`%${searchValue}%`);
        paramIndex++;
      }

      if (username) {
        query += ` AND ${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_USER_NAME} = $${paramIndex}`;
        parameters.push(username);
        paramIndex++;
      }

      if (stockStatus) {
        query += ` AND ${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_STATUS} = $${paramIndex}`;
        parameters.push(stockStatus);
        paramIndex++;
      }
    }

    return await paginateQuery(
      this.dataSource,
      query,
      parameters,
      paramIndex,
      payload,
      (column) => this.getOrderByColumn(column),
    );
  }

  private mapper(payload: UWEStockInvestmentEntity): UWEStockInvestmentEntity {
    const entity = new UWEStockInvestmentEntity();
    entity.stock_create_by   = payload.stock_create_by;
    entity.stock_create_dt   = payload.stock_create_dt;
    entity.stock_modify_by   = payload.stock_modify_by;
    entity.stock_modify_dt   = payload.stock_modify_dt;
    entity.stock_symbol      = payload.stock_symbol;
    entity.stock_type        = payload.stock_type;
    entity.stock_description = payload.stock_description;
    entity.stock_action      = payload.stock_action;
    entity.stock_quantity    = payload.stock_quantity;
    entity.stock_price       = payload.stock_price;
    entity.stock_funding     = payload.stock_funding;
    entity.stock_trade_date  = payload.stock_trade_date;
    entity.stock_status      = payload.stock_status || 'A';
    entity.stock_user_name   = payload.stock_user_name;
    return entity;
  }

  private getOrderByColumn(column: string): string {
    const map: Record<string, string> = {
      stock_symbol:      `${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_SYMBOL}`,
      stock_type:        `${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_TYPE}`,
      stock_action:      `${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_ACTION}`,
      stock_quantity:    `${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_QUANTITY}`,
      stock_price:       `${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_PRICE}`,
      stock_funding:     `${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_FUNDING}`,
      stock_trade_date:  `${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_TRADE_DATE}`,
      stock_status:      `${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_STATUS}`,
      stock_user_name:   `${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_USER_NAME}`,
      stock_description: `${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_DESCRIPTION}`,
    };
    return map[column] ?? `${this.I_aliasStock}.${UWEStockInvestmentEntity.STOCK_CREATE_DT}`;
  }
}