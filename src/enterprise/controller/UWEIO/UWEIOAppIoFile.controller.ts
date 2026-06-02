import { Controller, Post, Body } from '@nestjs/common';
import { UWEIOAppIoFileService } from 'src/enterprise/service/UWEIO/UWEIOAppIOFile.service';
import { UWEIOAppIoFileEntity } from '../../entity/UWEIO/UWEIOAppIoFile.entity';
import { UWEApiPath } from '../../components/environment/UWEApi.path';

@Controller(`${UWEApiPath.UWEIO}/app-io-file`)
export class UWEIOAppIoFileController {
  constructor(
    private readonly ioFileService: UWEIOAppIoFileService,
  ) {}

	@Post('insert')
	public async insertIOFile(@Body() body: UWEIOAppIoFileEntity): Promise<UWEIOAppIoFileEntity | UWEIOAppIoFileEntity[]> {
		return this.ioFileService.insertIOFile(body);
	}

	@Post('select-by-puid')
	public async selectByPuid(@Body() body: { uwe_puid: string }): Promise<UWEIOAppIoFileEntity> {
		return this.ioFileService.selectByPuid(body.uwe_puid);
	}

}