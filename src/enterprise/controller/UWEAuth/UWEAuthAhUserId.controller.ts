import { Controller, Post, Body, Get } from '@nestjs/common';
import { UWEAuthAhUserIdService } from '../../service/UWEAuth/UWEAuthAhUserId.service';
import { UWEAuthAhUserIdEntity } from '../../entity/UWEAuth/UWEAuthAhUserId.entity';
import { UWEApiPath } from '../../components/environment/UWEApi.path';
import { UWETableEntity } from 'src/enterprise/entity/UWETable/UWETable.entity';

@Controller(`${UWEApiPath.UWEAUTH}/ahuserid`)
export class UWEAuthAhUserIdController {
  constructor(
    private readonly uweAuthAhUserIdService: UWEAuthAhUserIdService
  ) {}

  @Post('create-new-user')
  public async createNewUser(@Body() body: UWEAuthAhUserIdEntity) {
    return this.uweAuthAhUserIdService.createNewUser(body);
  }

	@Post('check-duplicated-user')
	public async checkDuplicatedUser(@Body() body: UWEAuthAhUserIdEntity) {
		return this.uweAuthAhUserIdService.checkDuplicatedUser(body);
	}

	@Post('login-user')
	public async loginUser(@Body() body: UWEAuthAhUserIdEntity) {
		return this.uweAuthAhUserIdService.loginUser(body);
	}

	@Post('update-user')
	public async updateUser(@Body() body: UWEAuthAhUserIdEntity) {
		return this.uweAuthAhUserIdService.updateUser(body);
	}
	
	@Post('delete-user')
	public async deleteUser(@Body() body: UWEAuthAhUserIdEntity) {
		return this.uweAuthAhUserIdService.deleteUser(body);
	}

	@Post('select-user')
	public async selectUser(@Body() body: UWETableEntity) {
		return this.uweAuthAhUserIdService.selectUser(body);
	}

}