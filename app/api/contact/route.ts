import { deliverContact } from "@/lib/contact-delivery";
export const runtime = "nodejs";
export async function POST(request: Request) {
  return deliverContact(request);
}
