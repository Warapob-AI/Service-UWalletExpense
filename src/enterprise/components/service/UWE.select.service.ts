import { Injectable } from '@nestjs/common';
import { DataSource, EntityTarget, ObjectLiteral, FindOptionsWhere } from 'typeorm';

@Injectable()
export class UWESelectService {
  constructor(
		private readonly dataSource: DataSource
	) {}

  public async selectList<T extends ObjectLiteral>(
    entity: EntityTarget<T>,
    where?: Partial<T>,
  ): Promise<T[]> {
    const condition = this.cleanWhereCondition(where);

    return this.dataSource.manager.find(entity, {
      where: condition,
    });
  }

  public async selectFindOne<T extends ObjectLiteral>(
    entity: EntityTarget<T>,
    where?: Partial<T>,
  ): Promise<T | null> {
    const condition = this.cleanWhereCondition(where);

    return this.dataSource.manager.findOne(entity, {
      where: condition,
    });
  }

	public async selectCount<T extends ObjectLiteral>(
		entity: EntityTarget<T>,
		where?: Partial<T>
	): Promise<number> {
    const condition = this.cleanWhereCondition(where);

		return this.dataSource.manager.count(entity, {
			where: condition as any,
		});
	}

	public async selectCountFindOne<T extends ObjectLiteral>(
		entity: EntityTarget<T>,
		where?: Partial<T>
	): Promise<number> {
    const condition = this.cleanWhereCondition(where);

		const result = await this.dataSource.manager.findOne(entity, {
			where: condition as any,
		});

		return result ? 1 : 0;
	}

	private cleanWhereCondition<T extends ObjectLiteral>(where?: Partial<T>): FindOptionsWhere<T> | undefined {
    if (!where) return undefined;

    return Object.fromEntries(
      Object.entries(where).filter(([_, v]) => v !== null && v !== undefined)
    ) as FindOptionsWhere<T>;
  }

}