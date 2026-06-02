import { UWETableEntity } from '../../components/entity/UWETable.entity';
import { UWEBaseEntity } from '../../components/entity/UWEBase.entity';
import { UWEGenerateUserBy, UWEGenerateUserDt } from '../../components/entity/UWEGenerate.entity';

@UWETableEntity({ name: 'approve_debt_period_management', schema: 'UWEAPPROVE' })
@UWEGenerateUserBy({ createBy: 'app_create_by', modifyBy: 'app_modify_by' })
@UWEGenerateUserDt({ createDt: 'app_create_dt', modifyDt: 'app_modify_dt' })
export class UWEApproveDebtPeriodManagementEntity extends UWEBaseEntity {
  public static readonly APP_CREATE_BY      = 'app_create_by';
  public static readonly APP_CREATE_DT      = 'app_create_dt';
  public static readonly APP_MODIFY_BY      = 'app_modify_by';
  public static readonly APP_MODIFY_DT      = 'app_modify_dt';

  public app_create_by?:     string;
  public app_create_dt?:     string;
  public app_modify_by?:     string;
  public app_modify_dt?:     string;
}