import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UWEAuthAhUserIdEntity } from './enterprise/entity/UWEAuth/UWEAuthAhUserId.entity';
import { UWEAuthAhRoleIdEntity } from './enterprise/entity/UWEAuth/UWEAuthAhRoleId.entity';
import { UWEExpDebtManagementEntity } from './enterprise/entity/UWEExpense/UWEExpenseExpDebtManagement.entity';
import { UWEExpDebtPeriodManagementEntity } from './enterprise/entity/UWEExpense/UWEExpenseExpDebtPeriodManagement.entity';
import { UWEIOAppIoFileEntity } from './enterprise/entity/UWEIO/UWEIOAppIoFile.entity';
import { UWEApproveDebtPeriodManagementEntity } from './enterprise/entity/UWEApprove/UWEApproveAppDebtPeriodManagement.entity';
import { UWETableEntity } from './enterprise/entity/UWETable/UWETable.entity';

import { UWEAuthAhUserIdController } from './enterprise/controller/UWEAuth/UWEAuthAhUserId.controller';
import { UWEAuthAhRoleIdController } from './enterprise/controller/UWEAuth/UWEAuthAhRoleId.controller';
import { UWEExpDebtManagementController } from './enterprise/controller/UWEExpense/UWEExpenseExpDebtManagement.controller';
import { UWEExpDebtPeriodManagementController } from './enterprise/controller/UWEExpense/UWEExpenseExpDebtPeriodManagement.controller';
import { UWEIOAppIoFileController } from './enterprise/controller/UWEIO/UWEIOAppIoFile.controller';
import { UWEApproveDebtPeriodManagementController } from './enterprise/controller/UWEApprove/UWEApproveAppDebtPeriodManagement.controller';

import { UWEInsertService } from './enterprise/components/service/UWE.insert.service';
import { UWESelectService } from './enterprise/components/service/UWE.select.service';
import { UWEAuthAhUserIdService } from './enterprise/service/UWEAuth/UWEAuthAhUserId.service';
import { UWEAuthAhRoleIdService } from './enterprise/service/UWEAuth/UWEAuthAhRoleId.service';
import { UWEExpDebtManagementService } from './enterprise/service/UWEExpense/UWEExpenseExpDebtManagement.service';
import { UWEExpDebtPeriodManagementService } from './enterprise/service/UWEExpense/UWEExpenseExpDebtPeriodManagement.service';
import { UWEIOAppIoFileService } from './enterprise/service/UWEIO/UWEIOAppIOFile.service';
import { UWEApproveDebtPeriodManagementService } from './enterprise/service/UWEApprove/UWEApproveAppDebtPeriodManagement.service';
import { UWEStockInvestmentEntity } from './enterprise/entity/UWEStock/UWEStockInventment.entity';
import { UWEStockInvestmentController } from './enterprise/controller/UWEStock/UWEStockInvestment.controller';
import { UWEStockInvestmentService } from './enterprise/service/UWEStock/UWEStockInvestment.service';

const ENTITIES = [
  UWEAuthAhUserIdEntity,
  UWEAuthAhRoleIdEntity,
  UWEExpDebtManagementEntity,
  UWEExpDebtPeriodManagementEntity,
  UWEIOAppIoFileEntity,
  UWEStockInvestmentEntity,
  UWEApproveDebtPeriodManagementEntity,
  UWETableEntity,
];

const CONTROLLERS = [
  UWEAuthAhUserIdController,
  UWEAuthAhRoleIdController,
  UWEExpDebtManagementController,
  UWEExpDebtPeriodManagementController,
  UWEIOAppIoFileController,
  UWEStockInvestmentController,
  UWEApproveDebtPeriodManagementController,
];

const SERVICES = [
  UWEInsertService,
  UWESelectService,
  UWEAuthAhUserIdService,
  UWEAuthAhRoleIdService,
  UWEExpDebtManagementService,
  UWEExpDebtPeriodManagementService,
  UWEIOAppIoFileService,
  UWEStockInvestmentService,
  UWEApproveDebtPeriodManagementService,
];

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
      entities: ENTITIES,
      synchronize: false,
    }),
    TypeOrmModule.forFeature(ENTITIES),
  ],
  controllers: CONTROLLERS,
  providers: SERVICES,
  exports: SERVICES,
})
export class AppModule {}