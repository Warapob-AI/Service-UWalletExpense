import { DataSource } from 'typeorm';

export async function paginateQuery(
  dataSource: DataSource,
  baseQuery: string,
  parameters: any[],
  paramIndex: number,
  payload: any,
  getOrderByColumnFn: (col: string) => string
): Promise<{ data: any[]; total: number }> {
  let query = baseQuery;
  const countQuery = `SELECT COUNT(*) as total FROM (${query}) as count_table`;
  const countParameters = [...parameters];

  if (payload.orderBy) {
    const orderObj = typeof payload.orderBy === 'string' ? JSON.parse(payload.orderBy) : payload.orderBy;
    const orderStatements: string[] = [];

    for (const column of Object.keys(orderObj)) {
      const direction = orderObj[column];
      const orderBySql = getOrderByColumnFn(column);
      orderStatements.push(`${orderBySql} ${direction}`);
    }

    if (orderStatements.length > 0) {
      query += ` ORDER BY ${orderStatements.join(', ')}`;
    }
  } else {
    const defaultOrder = getOrderByColumnFn('default');
    if (defaultOrder && defaultOrder !== 'default') {
      query += ` ORDER BY ${defaultOrder}`;
    }
  }

	const isGetAll = payload.getAll === true || payload.getAll === 'true';

	if (!isGetAll) {
		const pageSize = payload.pageSize ? parseInt(payload.pageSize) : 10;
		const page = payload.page ? parseInt(payload.page) : 1;
		const offset = (page - 1) * pageSize;

		query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
		parameters = [...parameters, pageSize, offset];
	}

	const finalParameters = isGetAll ? [...parameters] : parameters;
  const [data, countResult] = await Promise.all([
    dataSource.query(query, finalParameters),
    dataSource.query(countQuery, countParameters)
  ]);

  return {
    data,
    total: parseInt(countResult[0]?.total || '0')
  };
}