import type { Tool } from '$lib/types';
import NixOSIcon from '../components/NixOSIcon.svelte';
import PythonIcon from '../components/PythonIcon.svelte';
import TypeScriptIcon from '../components/TypeScriptIcon.svelte';

export const tools: Tool[] = [
	{
		name: 'Story Downloader - Facebook and Instagram',
		description:
			'Un script que permite descargar historias de Facebook e Instagram con un solo clic',
		repo: 'https://github.com/oscar370/story-downloader-facebook-and-instagram',
		demo: 'https://greasyfork.org/en/scripts/507431-story-downloader-facebook-and-instagram',
		badges: [TypeScriptIcon]
	},
	{
		name: 'Marble Shell Matugen',
		description: 'Un binario que hace compatible Marble Shell con Matugen',
		repo: 'https://github.com/oscar370/marble-shell-matugen',
		badges: [PythonIcon]
	},
	{
		name: 'Configuración de NixOS',
		description: 'Mi sistema del día a día',
		repo: 'https://github.com/oscar370/nixos',
		badges: [NixOSIcon]
	}
];
