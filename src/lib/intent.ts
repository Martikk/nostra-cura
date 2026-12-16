/** What a visitor asked for before reaching the Operations contact form. */
export type Topic = "consultation" | "proposal" | "question";
export type Service = "project-management" | "estimating" | "operations" | "unsure";
export type Intent = { topic: Topic; service?: Service };

let current: Intent | null = null;

export function setIntent(intent: Intent) {
  current = intent;
  window.dispatchEvent(new Event("nccg:intent"));
}
export const getIntent = () => current;
