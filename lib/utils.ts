export function formatPrix(prix: number | string): string {
  const num = typeof prix === "string" ? parseInt(prix, 10) : prix;
  if (isNaN(num)) return "Prix sur demande";
  return num.toLocaleString("fr-FR").replace(/\s/g, " ") + " FCFA";
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trimEnd() + "…";
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // strip accents
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function getWhatsAppLink(message: string): string {
  const number = process.env.NEXT_PUBLIC_WHATSAPP ?? "237650606478";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
