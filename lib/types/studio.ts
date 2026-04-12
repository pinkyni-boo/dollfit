export type DollMode = "quick" | "photo-inspired";
export type PreviewTarget = "photo" | "doll";
export type MessageRole = "assistant" | "user";

export type DollProfile = {
  mode: DollMode;
  heightCm: number;
  weightKg: number;
  bodyType: string;
  skinTone: string;
  hairStyle: string;
  hairColor: string;
  aura: string;
  faceVibe: string;
  referencePhoto?: string;
};

export type BaseIdentity = {
  favoriteColors: string[];
  avoidedColors: string[];
  experimentationLevel: string;
  signatureStyle: string;
  makeupComfort: string;
  notes?: string;
};

export type CurrentVibe = {
  vibe: string;
  occasion: string;
  timeOfDay: string;
  confidence: string;
  colorGoal: string;
  notes?: string;
};

export type ChatMessage = {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
};

export type StyleDirection = {
  title: string;
  summary: string;
  palette: string[];
  silhouettes: string[];
  beautyNotes: string[];
  stylingFocus: string[];
};

export type OutfitOption = {
  id: string;
  title: string;
  description: string;
  pieces: string[];
  palette: string[];
  stylingNotes: string;
  previewMode: PreviewTarget;
};

export type PreviewOverlay = {
  label: string;
  color: string;
};

export type PreviewRender = {
  id: string;
  mode: PreviewTarget;
  title: string;
  summary: string;
  imageDataUrl?: string;
  overlays: PreviewOverlay[];
  fallbackReason?: string;
};

export type SavedLook = {
  id: string;
  savedAt: string;
  outfit: OutfitOption;
  vibe: CurrentVibe;
  preview?: PreviewRender;
};

export type StylistResponse = {
  assistantMessage: string;
  styleDirection: StyleDirection;
};

export type OutfitResponse = {
  assistantMessage: string;
  outfits: OutfitOption[];
};
