export interface ProjectItem {
	name: string;
	status: 'ACTIVE' | 'ARCHIVED' | 'PROTOTYPE';
	description: string;
	stack: string[];
	url: string;
}

/**
 * 项目展示数据（以下为占位示例，可按需修改或增删）
 */
export const PROJECTS: ProjectItem[] = [
	{
		name: 'Schema Blog Engine',
		status: 'ACTIVE',
		description: '基于 Astro 7.5 打造的「图式构筑」风格静态博客框架，零 UI 框架依赖，内置真实水墨 WebP 泼溅与暗/亮双主题。',
		stack: ['Astro 7.5', 'TypeScript', 'CSS Grid'],
		url: '/blog',
	},
	{
		name: 'Ink & Wireframe Lab',
		status: 'PROTOTYPE',
		description: '探索 SVG 滤镜、透明 Alpha 水墨遮罩与 3D 透视正八面体线框交互动效的浏览器实验集。',
		stack: ['Inline SVG', 'CSS Animation', 'ClientRouter'],
		url: '/lab',
	},
];
