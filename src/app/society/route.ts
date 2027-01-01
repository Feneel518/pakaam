import { openWhatsApp } from "@/lib/whatsapp";

export function GET() {
  return openWhatsApp("Hi Pakaam, I want a mango box in my society group order. Society: ");
}
