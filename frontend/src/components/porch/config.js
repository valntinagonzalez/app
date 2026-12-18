// Set to false to hide the Christmas section after the season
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

const OWN = "https://customer-assets-cm19k8pv.emergentagent.net/job_rosa-rosada--2hgieau2/artifacts/";

export const LOGO = `${OWN}60b6646ac64c4f59_c8d30a71-d9e9-4329-b8f8-76e83b5861b8.jpeg`;
export const VIDEO = `${OWN}7930479ce2008fe6_f83a32da-a0a1-4715-8c1d-ff811061eb03.mp4`;

// Text number for custom cake requests (taken from the owner's reference video)
export const PHONE_DISPLAY = "(361) 361-3064";
export const PHONE_SMS = "+13613613064";
export const smsLink = (body) => `sms:${PHONE_SMS}?&body=${encodeURIComponent(body)}`;

export const HOURS = [
  ["Wednesday – Saturday", "12 – 9 PM"],
  ["Sunday", "12 – 7 PM"],
  ["Monday – Tuesday", "Closed"],
];

export const IMG = {
  juice: `${OWN}44f5e2968d921018_9e4f0f96-8736-42f1-939f-4b81fc1f34d9.jpeg`,
  fruitBowl: `${OWN}d363c470c93a384e_97ff2524-094a-4bb7-a58a-56fcfac186ad.jpeg`,
  cottage: `${OWN}188e20c7d3ebb9ab_fe78da3c-52db-4227-9a73-00da2d87cd97.jpeg`,
  hero: `${OWN}5e6edce20cd2f9d5_728259f4-8e1c-40da-80d5-09a9abb6d536.jpeg`,
  pushPops: `${OWN}0fff89dcd935eba6_6e095f18-3c47-432a-a0c9-aa8530af9174.jpeg`,
  polarBears: `${OWN}1fadac677bf28d6d_6d193eea-0d19-4c2e-9dd6-96eb32284242.jpeg`,
  cookieBags: `${OWN}e64c43d2debf1a85_afce2e88-c40a-4748-96e7-17e86cc73a20.jpeg`,
  giftBox: `${OWN}4d750680ff97f706_60998c2f-5f4d-433b-9a94-c500f7985397.jpeg`,
};

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80 });
  else el.scrollIntoView({ behavior: "smooth" });
};
