/**
 * Facts about the center. Everything the page links to or promises lives
 * here, so a change of number, address or hours is a one-line edit.
 */
export const site = {
  url: "https://jolovic.me",
  name: "Logopedsko-defektološki centar Jolović",
  shortName: "Centar Jolović",
  brand: "Jolović",

  founder: {
    name: "Tijana Jolović",
    role: "logoped i defektolog",
    school: "Fakultet za specijalnu edukaciju i rehabilitaciju, Univerzitet u Beogradu",
  },

  phone: {
    display: "064 009 6100",
    e164: "+381640096100",
  },
  email: "info@jolovic.me",
  instagram: "logoped.jolovic",

  address: {
    street: "Mirka Milojkovića 18",
    area: "Višnjička Banja",
    city: "Beograd",
    zip: "11060",
    country: "RS",
  },
  // The pin of the Google Business Profile, at the entrance.
  geo: { latitude: 44.812888, longitude: 20.538099 },
  // Naselja iz kojih roditelji najlakše dolaze (za opis i lokalni SEO).
  nearby: ["Višnjička Banja", "Višnjica", "Karaburma", "Rospi Ćuprija", "Mirijevo", "Palilula", "Zvezdara"],

  hours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "19:00" },
} as const;

export const tel = `tel:${site.phone.e164}`;
export const viberLink = `viber://chat?number=${encodeURIComponent(site.phone.e164)}`;
export const whatsappLink = (text: string) =>
  `https://wa.me/${site.phone.e164.replace("+", "")}?text=${encodeURIComponent(text)}`;
export const instagramLink = `https://www.instagram.com/${site.instagram}/`;
export const mailLink = `mailto:${site.email}`;
// The center's Google Business Profile on Maps, by its place ID (the profile's
// own share link is https://maps.app.goo.gl/b7JgV5dbgAASSgFn7).
export const mapsLink = "https://www.google.com/maps?cid=704517451486806336";
