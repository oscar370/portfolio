import dashboardProductsImg from '$lib/assets/projects/dashboard-products.webp';
import quioscoImg from '$lib/assets/projects/quiosco.webp';
import uptaskImg from '$lib/assets/projects/uptask.webp';
import type { Project } from '$lib/types';
import ExpressIcon from '../components/ExpressIcon.svelte';
import MongoDBIcon from '../components/MongoDBIcon.svelte';
import MongooseIcon from '../components/MongooseIcon.svelte';
import NextIcon from '../components/NextIcon.svelte';
import PostgresIcon from '../components/PostgresIcon.svelte';
import PrismaIcon from '../components/PrismaIcon.svelte';
import ReactIcon from '../components/ReactIcon.svelte';
import SequelizeIcon from '../components/SequelizeIcon.svelte';
import TypeScriptIcon from '../components/TypeScriptIcon.svelte';

export const schoolProjects: Project[] = [
	{
		name: 'Administrador de productos',
		description: 'Panel de control para agregar, editar o eliminar productos. Construido con PERN',
		image: dashboardProductsImg,
		repo: 'https://github.com/oscar370/rest_api_typescript_frontend',
		demo: 'https://rest-api-typescript-frontend-hazel-six.vercel.app/',
		release: new Date(2025, 11, 14),
		badges: [TypeScriptIcon, ReactIcon, PostgresIcon, ExpressIcon, SequelizeIcon]
	},
	{
		name: 'UpTasks',
		description:
			'Administrador de tareas y proyectos. Construido con MERN. Para pruebas, puedes usar las credenciales: "correo@correo.com", "12345678"',
		image: uptaskImg,
		repo: 'https://github.com/oscar370/uptaks_frontend',
		demo: 'https://uptaks-frontend.vercel.app/auth/login',
		release: new Date(2025, 11, 22),
		badges: [TypeScriptIcon, ReactIcon, MongoDBIcon, ExpressIcon, MongooseIcon]
	},
	{
		name: 'Quiosco',
		description:
			'Menu de ordenes y dashboard para controlar las ordenes. El panel de control se encuentra en: "/admin/orders". Solo es accesible por URL',
		image: quioscoImg,
		repo: 'https://github.com/oscar370/quiosco_next_app_router',
		demo: 'https://quiosco-next-app-router-opal-beta.vercel.app',
		release: new Date(2025, 11, 24),
		badges: [TypeScriptIcon, NextIcon, PostgresIcon, PrismaIcon]
	}
];
