/** What every domain and feature publishes about itself. Plain data only. */
export interface ModuleManifest {
  id: string;
  title: string;
  description: string;
  /** Base route, for example "/agents/seo". */
  href: string;
  /** Sub-pages under href. The first path segment is the section id. */
  sections?: readonly { id: string; title: string }[];
}
