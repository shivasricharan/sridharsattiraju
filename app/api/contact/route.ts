import { handleForm } from "@/lib/handle-form";
import { contactSchema } from "@/lib/lead-schema";
import { fromContact } from "@/lib/leads";

export const runtime = "nodejs";
export const POST = (request: Request) => handleForm(request, contactSchema, fromContact);
