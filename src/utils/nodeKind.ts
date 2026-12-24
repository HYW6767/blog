export type NodeKind = 'encounter' | 'elite' | 'boss' | 'event' | 'respite' | 'temptation';

const NODE_LABELS: Record<NodeKind, string> = {
	encounter: 'LOG',
	elite: 'FEATURE',
	boss: 'NOTICE',
	event: 'ESSAY',
	respite: 'NOTE',
	temptation: 'LAB',
};

export function inferNodeKind(tags: string[] = []): NodeKind {
	const joined = tags.join(' ').toLowerCase();
	if (/置顶|公告|重要|boss|核心/.test(joined)) return 'boss';
	if (/精选|长文|深度|专题|elite/.test(joined)) return 'elite';
	if (/随笔|思考|生活|event/.test(joined)) return 'event';
	if (/教程|笔记|归档|工具|markdown|respite/.test(joined)) return 'respite';
	if (/实验|脑洞|项目|temptation/.test(joined)) return 'temptation';
	return 'encounter';
}

export function getNodeLabel(kind: NodeKind): string {
	return NODE_LABELS[kind];
}
