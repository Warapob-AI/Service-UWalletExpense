export const SQL_select_user = `
  SELECT 
    I_aliasAhUserId.user_create_by, 
    I_aliasAhUserId.user_create_dt, 
    I_aliasAhUserId.user_modify_by, 
    I_aliasAhUserId.user_modify_dt, 
    I_aliasAhUserId.user_name,
    I_aliasAhUserId.user_password,
    I_aliasAhUserId.user_firstname, 
    I_aliasAhUserId.user_lastname, 
    I_aliasAhUserId.user_email, 
    I_aliasAhUserId.user_salary, 
    I_aliasAhUserId.user_role,
    I_aliasAhRoleId.role_name_en,
    CASE 
      WHEN I_aliasAhRoleId.role_admin = true THEN 'true'
      ELSE 'false'
    END AS role_admin,
    I_aliasAhUserId.user_status
  FROM "UWEAUTH".ah_user_id I_aliasAhUserId
  left join "UWEAUTH".ah_role_id I_aliasAhRoleId on I_aliasAhRoleId.role_id = I_aliasAhUserId.user_role
  where 1=1
`