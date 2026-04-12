import { z } from "zod";

export const dollProfileSchema = z.object({
  mode: z.enum(["quick", "photo-inspired"]),
  heightCm: z.number().min(120).max(210),
  weightKg: z.number().min(35).max(150),
  bodyType: z.string().min(1),
  skinTone: z.string().min(1),
  hairStyle: z.string().min(1),
  hairColor: z.string().min(1),
  aura: z.string().min(1),
  faceVibe: z.string().min(1),
  referencePhoto: z.string().optional(),
});

export const baseIdentitySchema = z.object({
  favoriteColors: z.array(z.string()).min(1),
  avoidedColors: z.array(z.string()).min(1),
  experimentationLevel: z.string().min(1),
  signatureStyle: z.string().min(1),
  makeupComfort: z.string().min(1),
  notes: z.string().optional(),
});

export const currentVibeSchema = z.object({
  vibe: z.string().min(1),
  occasion: z.string().min(1),
  timeOfDay: z.string().min(1),
  confidence: z.string().min(1),
  colorGoal: z.string().min(1),
  notes: z.string().optional(),
});

export const chatMessageSchema = z.object({
  id: z.string(),
  role: z.enum(["assistant", "user"]),
  content: z.string(),
  createdAt: z.string(),
});

export const styleDirectionSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  palette: z.array(z.string()).min(1),
  silhouettes: z.array(z.string()).min(1),
  beautyNotes: z.array(z.string()).min(1),
  stylingFocus: z.array(z.string()).min(1),
});

export const outfitOptionSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  description: z.string().min(1),
  pieces: z.array(z.string()).min(1),
  palette: z.array(z.string()).min(1),
  stylingNotes: z.string().min(1),
  previewMode: z.enum(["photo", "doll"]),
});

export const previewOverlaySchema = z.object({
  label: z.string().min(1),
  color: z.string().min(1),
});

export const previewRenderSchema = z.object({
  id: z.string(),
  mode: z.enum(["photo", "doll"]),
  title: z.string().min(1),
  summary: z.string().min(1),
  imageDataUrl: z.string().optional(),
  overlays: z.array(previewOverlaySchema),
  fallbackReason: z.string().optional(),
});

export const stylistChatRequestSchema = z.object({
  guestId: z.string().optional(),
  dollProfile: dollProfileSchema,
  baseIdentity: baseIdentitySchema,
  currentVibe: currentVibeSchema,
  history: z.array(chatMessageSchema).default([]),
  message: z.string().min(1),
  previewSourcePreference: z.enum(["photo", "doll"]).default("photo"),
});

export const outfitRequestSchema = z.object({
  guestId: z.string().optional(),
  dollProfile: dollProfileSchema,
  baseIdentity: baseIdentitySchema,
  currentVibe: currentVibeSchema,
  styleDirection: styleDirectionSchema,
  prompt: z.string().optional(),
  previewSourcePreference: z.enum(["photo", "doll"]).default("photo"),
});

export const previewRequestSchema = z.object({
  guestId: z.string().optional(),
  outfit: outfitOptionSchema,
  currentVibe: currentVibeSchema,
  previewTarget: z.enum(["photo", "doll"]),
  referenceImage: z.string().optional(),
});

export const saveLookRequestSchema = z.object({
  guestId: z.string().optional(),
  outfit: outfitOptionSchema,
  vibe: currentVibeSchema,
  preview: previewRenderSchema.optional(),
});
