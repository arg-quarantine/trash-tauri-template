import type { Route } from "./+types/home";
import { Welcome } from "../features/welcome/welcome";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Trash Tauri Template" },
    { name: "description", content: "Welcome to Trash Tauri Template!" },
  ];
}

export default function Home() {
  return <Welcome />;
}
