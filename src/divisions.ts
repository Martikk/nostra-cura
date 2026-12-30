/** One typed description of each consulting division: labels, routes and section anchors. */
export type DivisionKey = "people" | "operations";

export type Division = {
  key: DivisionKey;
  /** Full service name shown in the switcher. */
  name: string;
  /** Short name for tight spaces such as the phone header. */
  shortName: string;
  base: string;
  profile: string;
  form: "contact-main" | "contact-operations";
  sections: readonly { id: string; label: string }[];
};

export const divisions: Record<DivisionKey, Division> = {
  people: {
    key: "people",
    name: "People Consulting",
    shortName: "People",
    base: "/people/",
    profile: "/liam/",
    form: "contact-main",
    sections: [
      { id: "home", label: "Home" },
      { id: "about", label: "About Us" },
      { id: "services", label: "Services" },
      { id: "team", label: "Our Team" },
      { id: "stories", label: "Your Stories" },
      { id: "contact", label: "Contact" },
    ],
  },
  operations: {
    key: "operations",
    name: "Operations Consulting",
    shortName: "Operations",
    base: "/operations/",
    profile: "/liam/?from=operations",
    form: "contact-operations",
    sections: [
      { id: "home", label: "Home" },
      { id: "about", label: "About Us" },
      { id: "services", label: "Services" },
      { id: "team", label: "Our Team" },
      { id: "work", label: "Our Work" },
      { id: "contact", label: "Contact" },
    ],
  },
};

export const divisionList = [divisions.people, divisions.operations] as const;

const clean = (pathname: string) => pathname.replace(/\/+$/, "") || "/";

/** Which division a URL belongs to; null on the entrance and unknown pages. */
export function divisionFromLocation(pathname: string, search = ""): DivisionKey | null {
  const path = clean(pathname);
  if (path === "/operations" || path.startsWith("/operations/")) return "operations";
  if (path === "/liam" && new URLSearchParams(search).get("from") === "operations") return "operations";
  if (path === "/people" || path === "/liam" || path === "/workbooks") return "people";
  if (path === "/privacy") {
    const params = new URLSearchParams(search);
    const from = params.get("from")?.replace(/^\/|\/$/g, "");
    if (from === "liam") return params.get("stream") === "operations" ? "operations" : "people";
    return from === "workbooks" ? "people" : from === "operations" || from === "people" ? from : null;
  }
  return null;
}

/** True on the scrolling page of a division, where section anchors exist. */
export function isDivisionHome(pathname: string, key: DivisionKey) {
  return clean(pathname) === clean(divisions[key].base);
}

export const sectionHref = (key: DivisionKey, id: string) => `${divisions[key].base}#${id}`;

/**
 * Where the switcher sends a visitor. Equivalent sections are preserved; Stories,
 * Work and biographies have no counterpart, so they open the other division's home.
 */
export function switchTarget(to: DivisionKey, pathname: string, activeSection: string | null) {
  const from: DivisionKey = to === "people" ? "operations" : "people";
  const shared = new Set(["about", "services", "team", "contact"]);
  if (isDivisionHome(pathname, from) && activeSection && shared.has(activeSection)) return sectionHref(to, activeSection);
  return divisions[to].base;
}
