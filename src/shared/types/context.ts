/** A saved piece of company context. */
export interface ContextSlice {
  id: string;
  title: string;
  category: string;
  content: string;
  source?: string;
  active?: boolean;
  tags?: string[];
}

/** Access to the company knowledge owned by Memory. Wired together in app/. */
export interface ContextLibrary {
  /** The saved list, or null when nothing has been saved yet. */
  read(): ContextSlice[] | null;
  write(list: ContextSlice[]): void;
}
