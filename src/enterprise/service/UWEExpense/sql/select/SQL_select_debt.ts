export const SQL_select_debt = `
  SELECT
    I_aliasExpDebt.uwe_puid,
    I_aliasExpDebt.debt_create_by,
    I_aliasExpDebt.debt_create_dt,
    I_aliasExpDebt.debt_modify_by,
    I_aliasExpDebt.debt_modify_dt,
    I_aliasExpDebt.debt_name,
    I_aliasExpDebt.debt_type,
    I_aliasExpDebt.debt_description,
    I_aliasExpDebt.debt_principal,
    I_aliasExpDebt.debt_interest_year,
    I_aliasExpDebt.debt_fee,
    I_aliasExpDebt.debt_start_date,
    I_aliasExpDebt.debt_end_date,
    I_aliasExpDebt.debt_ins_total,
    I_aliasExpDebt.debt_ins_amt,
    I_aliasExpDebt.debt_status,
		I_aliasExpDebt.debt_ins_paid,
		I_aliasExpDebt.debt_ins_total_all,
		I_aliasExpDebt.debt_user_name,
		I_aliasExpDebt.debt_balance
  FROM "UWEEXPENSE".exp_debt_management I_aliasExpDebt
  WHERE 1=1
`;