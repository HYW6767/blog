export interface ProjectItem {
	name: string;
	status: 'ACTIVE' | 'ARCHIVED' | 'PROTOTYPE';
	description: string;
	stack: string[];
	url: string;
}

/**
 * 项目展示数据（可按需新增真实项目）
 */
export const PROJECTS: ProjectItem[] = [];
