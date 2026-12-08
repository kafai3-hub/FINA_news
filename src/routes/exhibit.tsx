import { createFileRoute } from "@tanstack/react-router";
import { Briefing } from "@/components/briefing";

export const Route = createFileRoute("/exhibit")({ component: Briefing });
