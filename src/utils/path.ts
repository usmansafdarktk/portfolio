// Every link and file on the site goes through here, so the site keeps working if it moves to its own domain.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const path = (to: string) => `${base}/${to.replace(/^\//, "")}`;
