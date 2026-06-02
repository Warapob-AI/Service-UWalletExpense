export const SQL_select_debt_period = `
  SELECT
    I_aliasExpDebtPeriod.uwe_puid,
    I_aliasExpDebtPeriod.debt_create_by,
    I_aliasExpDebtPeriod.debt_create_dt,
    I_aliasExpDebtPeriod.debt_modify_by,
    I_aliasExpDebtPeriod.debt_modify_dt,
    I_aliasExpDebtPeriod.debt_name,
    I_aliasExpDebtPeriod.debt_period,
    I_aliasExpDebtPeriod.debt_type,
    I_aliasExpDebtPeriod.debt_description,
    I_aliasExpDebtPeriod.debt_ins_amt,
    I_aliasExpDebtPeriod.debt_due_date,
    I_aliasExpDebtPeriod.debt_status,
		I_aliasExpDebtPeriod.debt_user_name,
		I_aliasExpDebtPeriod.debt_puid_management,
		I_aliasExpDebtPeriod.debt_puid_approve,
		I_aliasExpDebtPeriod.debt_puid_io_file
  FROM "UWEEXPENSE".exp_debt_period_management I_aliasExpDebtPeriod
  WHERE 1=1
`;