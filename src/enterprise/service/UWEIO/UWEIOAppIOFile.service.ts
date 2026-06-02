import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { UWEInsertService } from '../../components/service/UWE.insert.service';
import { UWEIOAppIoFileEntity } from 'src/enterprise/entity/UWEIO/UWEIOAppIoFile.entity';

@Injectable()
export class UWEIOAppIoFileService {
  constructor(
    private readonly uweInsertService: UWEInsertService,
    private readonly dataSource: DataSource,
  ) {}

	public async insertIOFile(payload: UWEIOAppIoFileEntity): Promise<UWEIOAppIoFileEntity | UWEIOAppIoFileEntity[]> {
		const entity = this.mapper(payload);
		const result = await this.uweInsertService.insertWithResponse(UWEIOAppIoFileEntity, [entity]);
		return result ? result : entity;
	}

	public async selectByPuid(puid: string): Promise<UWEIOAppIoFileEntity> {
		return this.dataSource.manager.findOneOrFail(UWEIOAppIoFileEntity, {
			where: { uwe_puid: puid },
		});
	}


  private mapper(payload: UWEIOAppIoFileEntity): UWEIOAppIoFileEntity {
    const entity = new UWEIOAppIoFileEntity();
    entity.io_create_by   = payload.io_create_by;
		entity.io_create_dt   = payload.io_create_dt;
		entity.io_modify_by   = payload.io_modify_by;
		entity.io_modify_dt   = payload.io_modify_dt;
    entity.io_description = payload.io_description;
    entity.io_base_64     = payload.io_base_64;
    return entity;
  }
}