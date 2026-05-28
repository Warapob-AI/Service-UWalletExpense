import { Injectable } from '@nestjs/common';
import { DataSource, EntityTarget, ObjectLiteral } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { UWE_GENERATE_BY_KEYS, UWE_GENERATE_DT_KEYS } from '../entity/UWEGenerate.entity';

@Injectable()
export class UWEInsertService {
  constructor(private readonly dataSource: DataSource) {}

  public async insert<T extends ObjectLiteral>(
    entity: EntityTarget<T>,
    payload: T | T[]
  ): Promise<void> {
    const now = new Date();
    const byKeys = Reflect.getMetadata(UWE_GENERATE_BY_KEYS, entity);
    const dtKeys = Reflect.getMetadata(UWE_GENERATE_DT_KEYS, entity);

		const generate = (item: any) => {
      return {
        ...item,
        uwe_puid: uuidv4(),
        uwe_timestamp: now,
        ...(byKeys && {
          [byKeys.createBy]: item[byKeys.createBy] || 'SYSTEM',
          [byKeys.modifyBy]: item[byKeys.modifyBy] || 'SYSTEM',
        }),
        ...(dtKeys && {
          [dtKeys.createDt]: now,
          [dtKeys.modifyDt]: now,
        }),
      };
    };

    if (Array.isArray(payload)) {
      await this.dataSource.manager.save(entity, payload.map(item => generate(item)));
    } else {
      await this.dataSource.manager.save(entity, generate(payload));
    }
  }

	public async insertWithResponse<T extends ObjectLiteral>(
    entity: EntityTarget<T>,
    payload: T | T[]
  ): Promise<T | T[]> {
    const now = new Date();
    const byKeys = Reflect.getMetadata(UWE_GENERATE_BY_KEYS, entity);
    const dtKeys = Reflect.getMetadata(UWE_GENERATE_DT_KEYS, entity);

    const generate = (item: any) => {
      return {
        ...item,
        uwe_puid: uuidv4(),
        uwe_timestamp: now,
        ...(byKeys && {
          [byKeys.createBy]: item[byKeys.createBy] || 'SYSTEM',
          [byKeys.modifyBy]: item[byKeys.modifyBy] || 'SYSTEM',
        }),
        ...(dtKeys && {
          [dtKeys.createDt]: now,
          [dtKeys.modifyDt]: now,
        }),
      };
    };

    if (Array.isArray(payload)) {
      return await this.dataSource.manager.save(entity, payload.map(item => generate(item)));
    } else {
      return await this.dataSource.manager.save(entity, generate(payload));
    }
  }
}