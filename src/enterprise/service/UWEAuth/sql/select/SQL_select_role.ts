export const SQL_select_role = `
	select 
	I_aliasAhRoleId.role_id,
	I_aliasAhRoleId.role_name_en,
	I_aliasAhRoleId.role_name_th,
	I_aliasAhRoleId.role_description,
	I_aliasAhRoleId.role_status,
	I_aliasAhRoleId.role_create_by,
	I_aliasAhRoleId.role_create_dt,
	I_aliasAhRoleId.role_modify_by,
	I_aliasAhRoleId.role_modify_dt
	from "UWEAUTH".ah_role_id I_aliasAhRoleId
	where 1=1
`