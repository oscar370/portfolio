import GitHubIcon from '$lib/components/icons/GitHubIcon.svelte';
import type { SocialMedia } from '$lib/types';
import { Linkedin } from '@lucide/svelte';
import InstagramIcon from '../components/InstagramIcon.svelte';

export const socialMedia: SocialMedia[] = [
	{
		aria: 'GitHub',
		icon: GitHubIcon,
		link: 'https://github.com/oscar370'
	},
	{
		aria: 'Instagram',
		icon: InstagramIcon,
		link: 'https://www.instagram.com/oscar.dga.17/'
	},
	{
		aria: 'Linkedin',
		icon: Linkedin,
		link: 'https://www.linkedin.com/in/oscar-daniel-godinez-avalos-7779863b0'
	}
];
