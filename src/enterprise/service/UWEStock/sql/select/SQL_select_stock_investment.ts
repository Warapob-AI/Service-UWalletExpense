export const SQL_select_stock_investment = `
  SELECT
    I_aliasStock.uwe_puid,
    I_aliasStock.stock_symbol,
    I_aliasStock.stock_type,
    I_aliasStock.stock_description,
    I_aliasStock.stock_action,
    I_aliasStock.stock_quantity,
    I_aliasStock.stock_price,
    I_aliasStock.stock_funding,
    I_aliasStock.stock_trade_date,
    I_aliasStock.stock_status,
    I_aliasStock.stock_user_name,
    I_aliasStock.stock_create_by,
    I_aliasStock.stock_create_dt,
    I_aliasStock.stock_modify_by,
    I_aliasStock.stock_modify_dt
  FROM "UWESTOCK".stock_investment I_aliasStock
  WHERE 1 = 1
`;