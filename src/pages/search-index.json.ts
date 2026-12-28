import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { FRIENDS } from '../data/friends';

export interface SearchEntry {
	type: 'post' | 'project' | 'friend';
	category: 'notes' | 'writing' | 'thoughts' | 'project' | 'friend';
	title: string;
	description: string;
	tags: string[];
	date: string;
	url: string;
	body: string;
}

function stripMarkdown(input = ''): string {
	return input
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/`([^`]*)`/g, '$1')
		.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/^#{1,6}\s+/gm, '')
		.replace(/^[>\-*+]\s+/gm, '')
		.replace(/^\d+\.\s+/gm, '')
		.replace(/\|/g, ' ')
		.replace(/[*_~`]/g, '')
		.replace(/<[^>]+>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

function formatDate(date: Date): string {
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, '0');
	const d = String(date.getDate()).padStart(2, '0');
	return `${y}.${m}.${d}`;
}

export const GET: APIRoute = async () => {
	const posts = (await getCollection('blog')).sort(
		(a, b) =>
			Number(Boolean(b.data.pinned)) - Number(Boolean(a.data.pinned)) ||
			b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);

	const projects = (await getCollection('projects')).sort(
		(a, b) =>
			Number(Boolean(b.data.pinned)) - Number(Boolean(a.data.pinned)) ||
			b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);

	const entries: SearchEntry[] = [
		...posts.map((post) => ({
			type: 'post' as const,
			category: post.data.category,
			title: post.data.title,
			description: post.data.description,
			tags: post.data.tags,
			date: formatDate(post.data.pubDate),
			url: `/blog/${post.id}/`,
			body: stripMarkdown(post.body),
		})),
		...projects.map((project) => ({
			type: 'project' as const,
			category: 'project' as const,
			title: project.data.name,
			description: project.data.description,
			tags: project.data.stack,
			date: project.data.status,
			url: `/projects/${project.id}/`,
			body: `${project.data.name} ${project.data.description} ${project.data.stack.join(' ')} ${stripMarkdown(project.body)}`,
		})),
		...FRIENDS.map((friend) => ({
			type: 'friend' as const,
			category: 'friend' as const,
			title: friend.name,
			description: friend.description,
			tags: friend.tags,
			date: friend.group,
			url: friend.url,
			body: `${friend.name} ${friend.description} ${friend.tags.join(' ')} ${friend.url}`,
		})),
	];

	return new Response(JSON.stringify(entries), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
		},
	});
};
