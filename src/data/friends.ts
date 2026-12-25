export interface FriendLink {
	/** 站点或作者名称 */
	name: string;
	/** 站点链接（请替换为真实 URL） */
	url: string;
	/** 一句话简介 */
	description: string;
	/** 站点头像或图标 URL（可选，不填则回退为 avatarText 文字徽标） */
	avatar?: string;
	/** 无头像图片时显示的圆形徽标文字（建议 1~3 个字符） */
	avatarText: string;
	/** 徽标强调色（可选：'cobalt' | 'amber' | 'mint' | 'crimson'） */
	accent?: 'cobalt' | 'amber' | 'mint' | 'crimson';
	/** 站点关键词标签 */
	tags: string[];
	/** 分组名称（用于友链归档分区） */
	group: string;
}

/**
 * 友链数据配置（可按需修改或增删）
 */
export const FRIENDS: FriendLink[] = [
	{
		name: 'Nov',
		url: 'https://nov-ember.github.io/november-notes',
		description: 'November Notes · 十一月手记',
		avatar: '/friends/nov.svg',
		avatarText: 'NV',
		accent: 'cobalt',
		tags: ['笔记', '手记'],
		group: '同频好友',
	},
	{
		name: 'lhl',
		url: 'https://lhl-blog.pages.dev/',
		description: 'Seahappy 的博客 · 学习笔记、项目记录与日常随笔',
		avatar: '/friends/lhl.webp',
		avatarText: 'LHL',
		accent: 'amber',
		tags: ['笔记', '项目', '随笔'],
		group: '同频好友',
	},
	{
		name: 'azusa',
		url: 'https://azusaaa.com/',
		description: '朝西的窗 · 朝雾杏沙的个人博客',
		avatar: '/friends/azusa.png',
		avatarText: 'AZ',
		accent: 'mint',
		tags: ['个人博客', '随笔'],
		group: '同频好友',
	},
	{
		name: 'fucalos',
		url: 'https://blog.fucalos0319.workers.dev/',
		description: 'fucalos 的个人博客',
		avatarText: 'FC',
		accent: 'crimson',
		tags: ['个人博客'],
		group: '同频好友',
	},
	{
		name: 'pigeon',
		url: 'https://pigeon-blog-4es.pages.dev/',
		description: 'pigeon的拟态日常 · 个人博客与交互实验室',
		avatar: '/friends/pigeon.jpg',
		avatarText: 'PG',
		accent: 'cobalt',
		tags: ['算法', '交互实验'],
		group: '同频好友',
	},
	{
		name: '月白',
		url: 'https://www.bluish-white.top',
		description: '月白小筑 · 一个关于生活、代码与远方的阳光博客',
		avatar: '/friends/yuebai.svg',
		avatarText: '月白',
		accent: 'mint',
		tags: ['生活', '代码'],
		group: '同频好友',
	},
	{
		name: '小黄人-noir',
		url: 'https://noir-0814.github.io/',
		description: 'Noir-0814 · 个人博客与技术文档',
		avatar: '/friends/noir.ico',
		avatarText: 'NR',
		accent: 'amber',
		tags: ['技术文档', '博客'],
		group: '同频好友',
	},
];
