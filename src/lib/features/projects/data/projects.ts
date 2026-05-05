import adwImage from '$lib/assets/projects/adw-components-react.webp';
import finzenImg from '$lib/assets/projects/finzen.webp';
import focusBlockImg from '$lib/assets/projects/focus-block.webp';
import jetcutImg from '$lib/assets/projects/jetcut.webp';
import matudaImg from '$lib/assets/projects/matuda.webp';
import mclimonImg from '$lib/assets/projects/mclimon.webp';
import pywalifyImg from '$lib/assets/projects/pywalify.webp';
import sigaImg from '$lib/assets/projects/siga.webp';
import type { Project } from '$lib/types';
import DexieIcon from '../components/DexieIcon.svelte';
import DotNetIcon from '../components/DotNetIcon.svelte';
import NextIcon from '../components/NextIcon.svelte';
import PostgresIcon from '../components/PostgresIcon.svelte';
import PrismaIcon from '../components/PrismaIcon.svelte';
import PythonIcon from '../components/PythonIcon.svelte';
import ReactIcon from '../components/ReactIcon.svelte';
import RustIcon from '../components/RustIcon.svelte';
import TauriIcon from '../components/TauriIcon.svelte';
import TypeScriptIcon from '../components/TypeScriptIcon.svelte';

export const projects: Project[] = [
	{
		name: 'Jetcut',
		description: 'Acortador de enlaces construido con Next.js y Postgres',
		image: jetcutImg,
		repo: 'https://github.com/oscar370/jetcut',
		demo: 'https://jetcut.vercel.app',
		release: new Date(2026, 1, 13),
		badges: [TypeScriptIcon, NextIcon, PostgresIcon, PrismaIcon]
	},
	{
		name: 'Focus Block',
		description:
			'Extensión que bloquea páginas según un horario o un pomodoro para evitar distracciones',
		image: focusBlockImg,
		repo: 'https://github.com/oscar370/focus-block',
		release: new Date(2026, 0, 14),
		badges: [TypeScriptIcon, ReactIcon]
	},
	{
		name: 'Finzen',
		description:
			'Administrador de finanzas personales, funcionando localmente y offline con tecnología PWA',
		image: finzenImg,
		repo: 'https://github.com/oscar370/finzen',
		demo: 'https://finzenapp.net/',
		release: new Date(2026, 1, 9),
		badges: [TypeScriptIcon, ReactIcon, DexieIcon]
	},
	{
		name: 'Adwaita Lib',
		description: 'Una colección de componentes para React basada en Adwaita (GNOME)',
		image: adwImage,
		repo: 'https://github.com/oscar370/adw-components-react',
		demo: 'https://adw-components-react.netlify.app/',
		release: new Date(2026, 0, 21),
		badges: [TypeScriptIcon, ReactIcon]
	},
	{
		name: 'MCLimón',
		description: 'Sitio web para un servidor de Minecraft',
		image: mclimonImg,
		repo: 'https://github.com/oscar370/mclimon',
		demo: 'https://mclimon.com/',
		release: new Date(2025, 7, 21),
		badges: [TypeScriptIcon, ReactIcon]
	},
	{
		name: 'Matuda',
		description:
			'Control panel para Matugen con servicio y daemon que recrea las plantillas basado en los fondos de pantalla de GNOME',
		image: matudaImg,
		repo: 'https://github.com/oscar370/Matuda',
		release: new Date(2025, 11, 5),
		badges: [RustIcon, TypeScriptIcon, ReactIcon, TauriIcon]
	},
	{
		name: 'Pywalify',
		description: 'Interfaz para generar paletas de colores usando Pywal',
		image: pywalifyImg,
		repo: 'https://github.com/oscar370/pywalify',
		release: new Date(2025, 10, 7),
		badges: [RustIcon, TypeScriptIcon, TauriIcon, PythonIcon]
	},
	{
		name: 'SIGA',
		description: 'Un dashboard enfocado en la gestión de logística de almacenes',
		image: sigaImg,
		repo: 'https://github.com/oscar370/siga',
		demo: 'https://siga-eta.vercel.app/auth/login',
		release: new Date(2026, 4, 3),
		badges: [TypeScriptIcon, NextIcon, DotNetIcon, PostgresIcon]
	}
];
