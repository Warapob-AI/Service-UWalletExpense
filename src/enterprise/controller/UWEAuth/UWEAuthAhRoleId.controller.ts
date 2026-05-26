import { Controller, Post, Body } from '@nestjs/common';
import { UWEAuthAhRoleIdService } from '../../service/UWEAuth/UWEAuthAhRoleId.service';
import { UWEAuthAhRoleIdEntity } from '../../entity/UWEAuth/UWEAuthAhRoleId.entity';
import { UWEApiPath } from '../../components/environment/UWEApi.path';
import { UWETableEntity } from 'src/enterprise/entity/UWETable/UWETable.entity';

@Controller(`${UWEApiPath.UWEAUTH}/ahroleid`)
export class UWEAuthAhRoleIdController {
  constructor(
    private readonly uweAuthAhRoleIdService: UWEAuthAhRoleIdService,
  ) {}

  @Post('select-role-list')
  public async selectRoleList(@Body() body: UWETableEntity) {
    return this.uweAuthAhRoleIdService.selectRoleList(body);
  }

  @Post('role-by-id')
  public async getRoleById(@Body() body: UWEAuthAhRoleIdEntity): Promise<UWEAuthAhRoleIdEntity | null> {
    return this.uweAuthAhRoleIdService.getRoleById(body);
  }

  @Post('create-role')
  public async createRole(@Body() body: UWEAuthAhRoleIdEntity): Promise<void> {
    return this.uweAuthAhRoleIdService.createRole(body);
  }

  @Post('update-role')
  public async updateRole(@Body() body: UWEAuthAhRoleIdEntity): Promise<void> {
    return this.uweAuthAhRoleIdService.updateRole(body);
  }

  @Post('delete-role')
  public async deleteRole(@Body() body: UWEAuthAhRoleIdEntity): Promise<void> {
    return this.uweAuthAhRoleIdService.deleteRole(body);
  }

  @Post('check-duplicated-role')
  public async checkDuplicatedRole(@Body() body: UWEAuthAhRoleIdEntity): Promise<number> {
    return this.uweAuthAhRoleIdService.checkDuplicatedRole(body);
  }

  @Post('check-duplicated-role-for-update')
  public async checkDuplicatedRoleForUpdate(@Body() body: UWEAuthAhRoleIdEntity): Promise<number> {
    return this.uweAuthAhRoleIdService.checkDuplicatedRoleForUpdate(body);
  }
}