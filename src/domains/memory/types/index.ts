export interface Knowledge { id: string; title: string; category: string; source: string; active: boolean; tags: string[]; content: string }
export interface KnowledgeTemplate { title: string; category: string; tags: string[]; content: string }
export interface Collection { id: string; name: string; description: string; color: string; sheets: string[]; glyph: string; builtin: boolean }
export type FolderTone = 'folders' | 'notion' | 'links' | 'images' | 'texts' | 'files';
export type LibraryView = 'folder' | 'list';
export interface SavedItem { id: string; title: string; collectionId: string; source: string; url: string; snippet: string; savedAt: string; pinned: boolean; /** What an imported folder holds. */ files?: SavedItem[] }
export interface BrainNode { id: string; title: string; kind: string; color: string; x: number; y: number; root?: boolean; notes: string }
export interface BrainGraph { nodes: BrainNode[]; edges: [string, string][] }
export interface Connector { id: string; name: string; category: string; description: string; connected: boolean; syncMode: string; targetCollection: string; indexBrain: boolean; lastSync: string; itemCount: number }
export interface NotionChoice { id: string; title: string; type: 'page' | 'database'; imported?: boolean; children?: NotionChoice[] }
export interface McpConfig { enabled: boolean; endpoint: string; token: string; tools: Record<string, boolean> }
export interface McpTool { id: string; scope: string; description: string }
