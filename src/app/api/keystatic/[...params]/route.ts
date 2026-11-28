import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";
import { editionActive } from "@/lib/edition";

const handlers = makeRouteHandler({ config });
const introuvable = () => new Response("Not found", { status: 404 });

export const GET = editionActive ? handlers.GET : introuvable;
export const POST = editionActive ? handlers.POST : introuvable;
