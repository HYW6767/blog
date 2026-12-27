/**
 * 档案低语 / 终端电文槽数据源
 * - general: 蓝图秩序、泼墨温度、慢归档、八面体抽卡与实验室日常随感
 * - hint:    隐晦铺垫被封存的「深红终端」残片线索（可按需绑定 fragmentId）
 * - crimson: 深红终端（LE_ROUGE）激活后专属截获电文
 *
 * 新增或修改文案时，只需在本数组中增删条目即可自动进入首页洗牌队列。
 */
export type WhisperPool = 'general' | 'hint' | 'crimson';

export interface WhisperItem {
	id: string;
	pool: WhisperPool;
	tag: string;
	text: string;
	/** 预留：后续绑定彩蛋碎片收集系统时的碎片 ID */
	fragmentId?: string;
}

export const WHISPERS: WhisperItem[] = [
	// ===== general：日常档案随感（5 条）=====
	{
		id: 'gen-grid-order',
		pool: 'general',
		tag: 'ARCHIVE // NOTE',
		text: '把零散念头钉进 36px 的冷雾网格里，再难懂的问题也会慢慢显出结构。',
	},
	{
		id: 'gen-ink-warmth',
		pool: 'general',
		tag: 'ARCHIVE // NOTE',
		text: '精确的制图线需要一点泼墨的温度，就像理性的系统总该留出呼吸的留白。',
	},
	{
		id: 'gen-slow-archive',
		pool: 'general',
		tag: 'ARCHIVE // NOTE',
		text: '不追实时热点，只做慢归档；几个月后再翻回旧节点，能看见自己思考的折痕。',
	},
	{
		id: 'gen-octa-draft',
		pool: 'general',
		tag: 'ARCHIVE // NOTE',
		text: '不知道先读哪篇时，不妨去投掷那枚正八面体——让偶然替你掀开三个卡包。',
	},
	{
		id: 'gen-lab-boil',
		pool: 'general',
		tag: 'ARCHIVE // NOTE',
		text: '实验台里的线框每隔几帧就会微微颤动一次，那是纸面草图还在呼吸的证明。',
	},

	// ===== hint：隐晦彩蛋碎片线索（4 条，预留 fragmentId 扩展位）=====
	{
		id: 'hint-dice-extreme',
		pool: 'hint',
		tag: 'SIGNAL // ECHO',
		text: '八面体似乎不只在随机抽卡；当点数反复落在某个极值时，底噪会短暂偏红。',
		fragmentId: 'frag-dice-extreme',
	},
	{
		id: 'hint-search-cmd',
		pool: 'hint',
		tag: 'SIGNAL // ECHO',
		text: '按下 Ctrl+K 唤出检索框，试着输入「清算」——只是完整的恢复密钥，被拆开藏在了白昼与暗域的缝隙里。',
		fragmentId: 'residue-log',
	},
	{
		id: 'hint-knock-mark',
		pool: 'hint',
		tag: 'SIGNAL // ECHO',
		text: '有些封存层没有显眼的门把手——试着连续叩响同一枚图式标识，听听回声。',
		fragmentId: 'frag-knock-mark',
	},
	{
		id: 'hint-read-nodes',
		pool: 'hint',
		tag: 'SIGNAL // ECHO',
		text: '据说旧版本的深红残片散落在不同归档节点里，慢慢阅览，它们会自己拼合。',
		fragmentId: 'frag-read-nodes',
	},
	{
		id: 'hint-pat-head',
		pool: 'hint',
		tag: 'SIGNAL // ECHO',
		fragmentId: 'golden-thread',
		text: '摸摸作者的头，似乎会有什么事发生？',
	},
	{
		id: 'hint-floral-lab',
		pool: 'hint',
		tag: 'SIGNAL // ECHO',
		fragmentId: 'floral-shoes',
		text: '“她希望归于尘土，于是所有渴望生的事物都将归于尘土。”——档案编号 T-04-53；若在实验室将线框频率反复推向两极，或许能在杂讯深处调出那缕粉绿余香。',
	},
	{
		id: 'hint-pwie-name',
		pool: 'hint',
		tag: 'SIGNAL // ECHO',
		text: '在数据库的角落，残留着一个似乎被人遗忘的名字——「Pwie」。',
	},

	// ===== crimson：深红终端专属截获电文（4 条）=====
	{
		id: 'crm-red-rain',
		pool: 'crimson',
		tag: 'LE_ROUGE // TTY',
		text: '>_ [WARN] 侦测到纵向红雨残留信号，背景网格已切换为高压覆写模式。',
	},
	{
		id: 'crm-proto-zero',
		pool: 'crimson',
		tag: 'LE_ROUGE // TTY',
		text: '>_ 原型档案层 #00 已唤醒；被废弃的粗野红黑草图从未真正离开过这里。',
	},
	{
		id: 'crm-override-log',
		pool: 'crimson',
		tag: 'LE_ROUGE // TTY',
		text: '>_ SIGNAL: OVERRIDE — 所有蓝图辅助线正在接收来自地下终端的同步校验。',
	},
	{
		id: 'crm-safe-return',
		pool: 'crimson',
		tag: 'LE_ROUGE // TTY',
		text: '>_ 若刺目，随时点击右上角终端菱形即可退回安全的冷雾暗域或白昼蓝图。',
	},
];
