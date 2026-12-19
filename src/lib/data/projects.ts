import adwImage from "$lib/assets/projects/adw-components-react.webp";
import finzenImg from "$lib/assets/projects/finzen.webp";
import focusBlockImg from "$lib/assets/projects/focus-block.webp";
import jetcutImg from "$lib/assets/projects/jetcut.webp";
import matudaImg from "$lib/assets/projects/matuda.webp";
import mclimonImg from "$lib/assets/projects/mclimon.webp";
import pywalifyImg from "$lib/assets/projects/pywalify.webp";
import sigaImg from "$lib/assets/projects/siga.webp";
import Dexie from "$lib/components/icons/Dexie.svelte";
import DotNet from "$lib/components/icons/DotNet.svelte";
import Next from "$lib/components/icons/Nextjs.svelte";
import Postgres from "$lib/components/icons/Postgre.svelte";
import Prisma from "$lib/components/icons/Prisma.svelte";
import Python from "$lib/components/icons/Python.svelte";
import React from "$lib/components/icons/React.svelte";
import Rust from "$lib/components/icons/Rust.svelte";
import Solid from "$lib/components/icons/Solid.svelte";
import Tauri from "$lib/components/icons/Tauri.svelte";
import TypeScript from "$lib/components/icons/TypeScript.svelte";
import { m } from "$lib/paraglide/messages";

export const projects = [
  {
    name: "Jetcut",
    description: m.jetcut(),
    image: jetcutImg,
    repo: "https://github.com/oscar370/jetcut",
    demo: "https://jetcut.vercel.app",
    release: new Date(2026, 1, 13),
    badges: [TypeScript, Next, Postgres, Prisma],
  },
  {
    name: "Focus Block",
    description: m.focus_block(),
    image: focusBlockImg,
    repo: "https://github.com/oscar370/focus-block",
    release: new Date(2026, 0, 14),
    badges: [TypeScript, React],
  },
  {
    name: "Finzen",
    description: m.finzen(),
    image: finzenImg,
    repo: "https://github.com/oscar370/finzen",
    demo: "https://finzenapp.net/",
    release: new Date(2026, 1, 9),
    badges: [TypeScript, React, Dexie],
  },
  {
    name: "Adwaita Lib",
    description: m.adw_lib(),
    image: adwImage,
    repo: "https://github.com/oscar370/adw-components-react",
    demo: "https://adw-components-react.netlify.app/",
    release: new Date(2026, 0, 21),
    badges: [TypeScript, React],
  },
  {
    name: "MCLimón",
    description: m.mclimon(),
    image: mclimonImg,
    repo: "https://github.com/oscar370/mclimon",
    demo: "https://mclimon.com/",
    release: new Date(2025, 7, 21),
    badges: [TypeScript, React],
  },
  {
    name: "Matuda",
    description: m.matuda(),
    image: matudaImg,
    repo: "https://github.com/oscar370/Matuda",
    release: new Date(2025, 11, 5),
    badges: [Rust, TypeScript, Solid, Tauri],
  },
  {
    name: "Pywalify",
    description: m.pywalify(),
    image: pywalifyImg,
    repo: "https://github.com/oscar370/pywalify",
    release: new Date(2025, 10, 7),
    badges: [Rust, TypeScript, Tauri, Python],
  },
  {
    name: "SIGA",
    description: m.siga(),
    image: sigaImg,
    repo: "https://github.com/oscar370/siga",
    demo: "https://siga-eta.vercel.app/auth/login",
    release: new Date(2026, 4, 3),
    badges: [TypeScript, Next, DotNet, Postgres],
  },
];
