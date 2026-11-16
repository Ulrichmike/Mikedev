/** Événement écouté par le formulaire de contact pour le pré-remplir. */
export const PROJECT_BRIEF_EVENT = "mw:project-brief";

export interface ProjectBrief {
  type: string;
  message?: string;
}

/** Types de projet partagés par le configurateur et le formulaire. */
export const PROJECT_TYPES = ["Site vitrine", "E-commerce", "App web", "SaaS", "Autre"] as const;
