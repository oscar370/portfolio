import adwImage from "$lib/assets/projects/adw-components-react.webp";
import chromaKitImg from "$lib/assets/projects/chroma-kit.webp";
import finzenImg from "$lib/assets/projects/finzen.webp";
import focusBlockImg from "$lib/assets/projects/focus-block.webp";
import jetcutImg from "$lib/assets/projects/jetcut.webp";
import matudaImg from "$lib/assets/projects/matuda.webp";
import mclimonImg from "$lib/assets/projects/mclimon.webp";
import pywalifyImg from "$lib/assets/projects/pywalify.webp";
import sigaImg from "$lib/assets/projects/siga.webp";
import Astro from "$lib/components/icons/Astro.svelte";
import DaisyUI from "$lib/components/icons/DaisyUI.svelte";
import Dexie from "$lib/components/icons/Dexie.svelte";
import DotNet from "$lib/components/icons/DotNet.svelte";
import Next from "$lib/components/icons/Nextjs.svelte";
import Postgres from "$lib/components/icons/Postgre.svelte";
import Prisma from "$lib/components/icons/Prisma.svelte";
import Python from "$lib/components/icons/Python.svelte";
import React from "$lib/components/icons/React.svelte";
import Rust from "$lib/components/icons/Rust.svelte";
import Svelte from "$lib/components/icons/Svelte.svelte";
import Tailwind from "$lib/components/icons/Tailwind.svelte";
import Tauri from "$lib/components/icons/Tauri.svelte";
import TypeScript from "$lib/components/icons/TypeScript.svelte";
import { m } from "$lib/paraglide/messages";

export const projects = [
  {
    name: "SIGA",
    description: m.siga(),
    image: sigaImg,
    repo: "https://github.com/oscar370/siga",
    demo: "https://siga-eta.vercel.app/auth/login",
    order: 1,
    badges: [TypeScript, Next, Tailwind, DotNet, Postgres],
  },
  {
    name: "Finzen",
    description: m.finzen(),
    image: finzenImg,
    repo: "https://github.com/oscar370/finzen",
    demo: "https://finzenapp.net/",
    order: 2,
    badges: [TypeScript, React, Tailwind, Dexie],
  },
  {
    name: "Matuda",
    description: m.matuda(),
    image: matudaImg,
    repo: "https://github.com/oscar370/matuda",
    order: 5,
    badges: [Rust, TypeScript, React, Tailwind, Tauri],
  },
  {
    name: "Jetcut",
    description: m.jetcut(),
    image: jetcutImg,
    repo: "https://github.com/oscar370/jetcut",
    demo: "https://jetcut.vercel.app",
    order: 6,
    badges: [TypeScript, Next, Tailwind, Postgres, Prisma],
  },
  {
    name: "MCLimón",
    description: m.mclimon(),
    image: mclimonImg,
    repo: "https://github.com/oscar370/mclimon",
    demo: "https://mclimon.com/",
    order: 4,
    badges: [TypeScript, Astro, React, Tailwind],
  },
  {
    name: "Adwaita Components React",
    description: m.adw_lib(),
    image: adwImage,
    repo: "https://github.com/oscar370/adw-components-react",
    demo: "https://adw-components-react.netlify.app/",
    order: 7,
    badges: [TypeScript, React, Tailwind],
  },
  {
    name: "Focus Block",
    description: m.focus_block(),
    image: focusBlockImg,
    repo: "https://github.com/oscar370/focus-block",
    order: 8,
    badges: [TypeScript, React, Tailwind],
  },
  {
    name: "Pywalify",
    description: m.pywalify(),
    image: pywalifyImg,
    repo: "https://github.com/oscar370/pywalify",
    order: 9,
    badges: [Rust, TypeScript, Tauri, Python],
  },
  {
    name: "Chroma Kit",
    description: m.chroma_kit(),
    image: chromaKitImg,
    repo: "https://github.com/oscar370/chroma-kit",
    demo: "https://chroma-kit.vercel.app/",
    order: 3,
    badges: [TypeScript, Svelte, Tailwind, DaisyUI],
  },
];
