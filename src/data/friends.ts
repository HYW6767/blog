export interface FriendLink {
	/** 站点或作者名称 */
	name: string;
	/** 站点链接（请替换为真实 URL） */
	url: string;
	/** 一句话简介 */
	description: string;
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
 * 友链数据配置（以下为占位示例，可按需修改或增删）
 */
export const FRIENDS: FriendLink[] = [
	{
		name: '蓝图笔记',
		url: 'https://example.com/blueprint',
		description: '专注前端工程、UI 动效与设计系统的长期技术笔记。',
		avatarText: 'BP',
		accent: 'cobalt',
		tags: ['前端', '设计系统'],
		group: '同频站点',
	},
	{
		name: '都市档案室',
		url: 'https://example.com/archive',
		description: '游戏美术拆解、叙事评论与世界观设定整理。',
		avatarText: 'DA',
		accent: 'amber',
		tags: ['游戏美术', '设定集'],
		group: '同频站点',
	},
	{
		name: '纸本杂记',
		url: 'https://example.com/paper',
		description: '记录读书随笔、工具评测与偶尔的摄影切片。',
		avatarText: 'PZ',
		accent: 'mint',
		tags: ['随笔', '阅读'],
		group: '生活与工具',
	},
	{
		name: '赤红终端',
		url: 'https://example.com/terminal',
		description: '折腾 Linux、命令行效率工具与开源小项目的地方。',
		avatarText: 'RT',
		accent: 'crimson',
		tags: ['开源', 'CLI'],
		group: '生活与工具',
	},
];
