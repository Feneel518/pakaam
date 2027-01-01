import { openWhatsApp } from "@/lib/whatsapp";

export function GET() {
  return openWhatsApp("Hi Pakaam, I want to book a mango box");
}
