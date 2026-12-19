import dashboardProductsImg from "$lib/assets/projects/dashboard-products.webp";
import quioscoImg from "$lib/assets/projects/quiosco.webp";
import uptaskImg from "$lib/assets/projects/uptask.webp";
import Express from "$lib/components/icons/Express.svelte";
import MongoDB from "$lib/components/icons/MongoDb.svelte";
import Mongoose from "$lib/components/icons/Mongoose.svelte";
import Next from "$lib/components/icons/Nextjs.svelte";
import Postgres from "$lib/components/icons/Postgre.svelte";
import Prisma from "$lib/components/icons/Prisma.svelte";
import React from "$lib/components/icons/React.svelte";
import Sequelize from "$lib/components/icons/Sequelize.svelte";
import Tailwind from "$lib/components/icons/Tailwind.svelte";
import TypeScript from "$lib/components/icons/TypeScript.svelte";
import { m } from "$lib/paraglide/messages";

export const schoolProjects = [
  {
    name: m["kiosco.name"](),
    description: m["kiosco.description"](),
    image: quioscoImg,
    repo: "https://github.com/oscar370/quiosco_next_app_router",
    demo: "https://quiosco-next-app-router-opal-beta.vercel.app",
    order: 1,
    badges: [TypeScript, Next, Tailwind, Postgres, Prisma],
  },
  {
    name: "UpTasks",
    description: m.uptask(),
    image: uptaskImg,
    repo: "https://github.com/oscar370/uptaks_frontend",
    demo: "https://uptaks-frontend.vercel.app/auth/login",
    order: 2,
    badges: [TypeScript, React, Tailwind, MongoDB, Express, Mongoose],
  },
  {
    name: m["admin_products.name"](),
    description: m["admin_products.description"](),
    image: dashboardProductsImg,
    repo: "https://github.com/oscar370/rest_api_typescript_frontend",
    demo: "https://rest-api-typescript-frontend-hazel-six.vercel.app/",
    order: 3,
    badges: [TypeScript, React, Tailwind, Postgres, Express, Sequelize],
  },
];
