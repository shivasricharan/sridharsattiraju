import { handleForm } from "@/lib/handle-form";
import { readinessSchema } from "@/lib/lead-schema";
import { fromReadiness } from "@/lib/leads";

export const runtime = "nodejs";
export const POST = (request: Request) => handleForm(request, readinessSchema, fromReadiness);
