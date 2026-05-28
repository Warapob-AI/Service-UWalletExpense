import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UWEAuthAhUserIdEntity } from './enterprise/entity/UWEAuth/UWEAuthAhUserId.entity';
import { UWEInsertService } from './enterprise/components/service/UWE.insert.service';
import { UWESelectService } from './enterprise/components/service/UWE.select.service';
import { UWEAuthAhUserIdController } from './enterprise/controller/UWEAuth/UWEAuthAhUserId.controller';
import { UWEAuthAhUserIdService } from './enterprise/service/UWEAuth/UWEAuthAhUserId.service';
import { UWEAuthAhRoleIdController } from './enterprise/controller/UWEAuth/UWEAuthAhRoleId.controller';
import { UWEAuthAhRoleIdService } from './enterprise/service/UWEAuth/UWEAuthAhRoleId.service';
import { UWEAuthAhRoleIdEntity } from './enterprise/entity/UWEAuth/UWEAuthAhRoleId.entity';
import { UWETableEntity } from './enterprise/entity/UWETable/UWETable.entity';
import { UWEExpDebtManagementEntity } from './enterprise/entity/UWEExpense/UWEExpenseExpDebtManagement.entity';
import { UWEExpDebtManagementController } from './enterprise/controller/UWEExpense/UWEExpenseExpDebtManagement.controller';
import { UWEExpDebtManagementService } from './enterprise/service/UWEExpense/UWEExpenseExpDebtManagement.service';
import { UWEExpDebtPeriodManagementEntity } from './enterprise/entity/UWEExpense/UWEExpenseExpDebtPeriodManagement.entity';
import { UWEExpDebtPeriodManagementController } from './enterprise/controller/UWEExpense/UWEExpenseExpDebtPeriodManagement.controller';
import { UWEExpDebtPeriodManagementService } from './enterprise/service/UWEExpense/UWEExpenseExpDebtPeriodManagement.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [
        UWEAuthAhUserIdEntity,
        UWEAuthAhRoleIdEntity,
				UWEExpDebtManagementEntity,
				UWEExpDebtPeriodManagementEntity,
        UWETableEntity,
      ],
      synchronize: false,
    }),
    TypeOrmModule.forFeature([
      UWEAuthAhUserIdEntity,
      UWEAuthAhRoleIdEntity,
			UWEExpDebtManagementEntity,
			UWEExpDebtPeriodManagementEntity,
      UWETableEntity,
    ]),
  ],
  controllers: [
    UWEAuthAhUserIdController,
    UWEAuthAhRoleIdController,
		UWEExpDebtManagementController,
		UWEExpDebtPeriodManagementController,
  ],
  providers: [
    UWEInsertService,
    UWESelectService,
    UWEAuthAhUserIdService,
    UWEAuthAhRoleIdService,
		UWEExpDebtManagementService,
		UWEExpDebtPeriodManagementService,
  ],
  exports: [
    UWEInsertService,
    UWESelectService,
    UWEAuthAhUserIdService,
    UWEAuthAhRoleIdService,
		UWEExpDebtManagementService,
		UWEExpDebtPeriodManagementService,
  ],
})
export class AppModule {}