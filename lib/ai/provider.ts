import { hasGemini } from "@/lib/env";
import {
  generateFallbackOutfits,
  generateFallbackPreview,
  generateFallbackStylistResponse,
} from "@/lib/ai/fallback";
import {
  generateGeminiOutfits,
  generateGeminiPreview,
  generateGeminiStylistResponse,
} from "@/lib/ai/gemini";
import type {
  BaseIdentity,
  CurrentVibe,
  DollProfile,
  OutfitOption,
  OutfitResponse,
  PreviewRender,
  PreviewTarget,
  StyleDirection,
  StylistResponse,
} from "@/lib/types/studio";

export async function getStylistResponse(input: {
  dollProfile: DollProfile;
  baseIdentity: BaseIdentity;
  currentVibe: CurrentVibe;
  message: string;
}): Promise<StylistResponse> {
  if (!hasGemini()) {
    return generateFallbackStylistResponse(input);
  }

  try {
    return await generateGeminiStylistResponse(input);
  } catch {
    return generateFallbackStylistResponse(input);
  }
}

export async function getOutfitResponse(input: {
  dollProfile: DollProfile;
  baseIdentity: BaseIdentity;
  currentVibe: CurrentVibe;
  styleDirection: StyleDirection;
  prompt?: string;
  previewSourcePreference: PreviewTarget;
}): Promise<OutfitResponse> {
  if (!hasGemini()) {
    return generateFallbackOutfits(input);
  }

  try {
    return await generateGeminiOutfits(input);
  } catch {
    return generateFallbackOutfits(input);
  }
}

export async function getPreviewResponse(input: {
  outfit: OutfitOption;
  currentVibe: CurrentVibe;
  previewTarget: PreviewTarget;
  referenceImage?: string;
}): Promise<PreviewRender> {
  if (!hasGemini()) {
    return generateFallbackPreview({
      ...input,
      hasReferenceImage: Boolean(input.referenceImage),
    });
  }

  try {
    const preview = await generateGeminiPreview(input);

    if (preview.imageDataUrl) {
      return preview;
    }

    return generateFallbackPreview({
      ...input,
      hasReferenceImage: Boolean(input.referenceImage),
    });
  } catch {
    return generateFallbackPreview({
      ...input,
      hasReferenceImage: Boolean(input.referenceImage),
    });
  }
}
