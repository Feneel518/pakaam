/** Sends the visitor to a WhatsApp chat with Pakaam, with the words already typed. */
export function openWhatsApp(text: string) {
  return new Response(null, {
    status: 307,
    headers: { Location: `https://wa.me/919099064667?text=${encodeURIComponent(text)}` },
  });
}
