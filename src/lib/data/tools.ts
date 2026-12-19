import NixOs from "$lib/components/icons/NixOs.svelte";
import Python from "$lib/components/icons/Python.svelte";
import TypeScript from "$lib/components/icons/TypeScript.svelte";
import { m } from "$lib/paraglide/messages";

export const tools = [
  {
    name: "Story Downloader - Facebook & Instagram",
    description: m.story_downloader(),
    repo: "https://github.com/oscar370/story-downloader-facebook-and-instagram",
    demo: "https://greasyfork.org/en/scripts/507431-story-downloader-facebook-and-instagram",
    badges: [TypeScript],
  },
  {
    name: "Marble Shell and Matugen",
    description: m.marble_shell(),
    repo: "https://github.com/oscar370/marble-shell-matugen",
    badges: [Python],
  },
  {
    name: m.title_nixos(),
    description: m.nixos(),
    repo: "https://github.com/oscar370/nixos",
    badges: [NixOs],
  },
  {
    name: "Jackify Nix",
    description: m.jackify_nix(),
    repo: "https://github.com/oscar370/jackify-nix",
    badges: [NixOs],
  },
];
