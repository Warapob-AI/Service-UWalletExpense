export class UWETableEntity {
	public static readonly LIMIT = 'limit';
	public static readonly ORDERBY = 'orderBy';
	public static readonly PAGE = 'page';
	public static readonly PAGESIZE = 'pageSize';
	public static readonly SEARCH = 'search';

	public limit?: number; 
	public orderBy?: string; 
	public page?: number; 
	public pageSize?: number;
	public search?: string;
}