import type { Component } from 'svelte';

export type Project = {
	name: string;
	description: string;
	image: string;
	repo: string;
	release: Date;
	demo?: string;
	badges: Component[];
};

export type SocialMedia = {
	aria: string;
	icon: Component;
	link: string;
};

export type Tool = {
	name: string;
	description: string;
	repo: string;
	demo?: string;
	badges: Component[];
};
