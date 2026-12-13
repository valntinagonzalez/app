// Cambia a false para ocultar la sección navideña cuando termine la temporada
export const SHOW_CHRISTMAS = true;

export const BRAND = "The Porch Baker and Dessert";
export const ADDRESS = "7604 S Redwood Rd, West Jordan, UT 84084";
export const MAP_EMBED =
  "https://maps.google.com/maps?q=7604%20S%20Redwood%20Rd,%20West%20Jordan,%20UT%2084084&t=&z=15&ie=UTF8&iwloc=&output=embed";
export const MAP_DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=7604+S+Redwood+Rd,+West+Jordan,+UT+84084";

export const SOCIAL = {
  instagram: "https://www.instagram.com/the_porch21/",
  facebook: "https://www.facebook.com/profile.php?id=61584313587188",
  tiktok: "https://www.tiktok.com/@the.porch21",
};

const u = (id) =>
  `https://images.unsplash.com/${id}?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=80&w=1400`;

export const IMG = {
  hero: u("photo-1659271940584-25589f320198"),
  layer: u("photo-1621794598988-d7f895197dc8"),
  macarons: u("photo-1612198790700-0ff08cb726e5"),
  cupcakes: u("photo-1595665094099-10d5b8c7aaeb"),
  slice: u("photo-1761637604927-e3656dc81383"),
  pastries: u("photo-1483695028939-5bb13f8648b0"),
  macRed: u("photo-1698599620639-d4409e51ad82"),
  xmasBox: u("photo-1693464323440-e2d55f520411"),
  xmasTray: u("photo-1638217335700-d39d4753de51"),
  xmasCookies: u("photo-1607919966670-90622ba53a0b"),
};

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80 });
  else el.scrollIntoView({ behavior: "smooth" });
};
