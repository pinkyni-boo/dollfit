import { GoogleGenAI } from "@google/genai";

import { env } from "@/lib/env";
import {
  buildOutfitPrompt,
  buildPreviewPrompt,
  buildStylistPrompt,
} from "@/lib/ai/prompts";
import {
  outfitOptionSchema,
  previewRenderSchema,
  styleDirectionSchema,
} from "@/lib/validators";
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

function createGeminiClient() {
  if (!env.geminiApiKey) {
    return null;
  }

  return new GoogleGenAI({ apiKey: env.geminiApiKey });
}

function extractText(response: {
  text?: string;
  candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
}) {
  if (response.text) {
    return response.text;
  }

  return response.candidates
    ?.flatMap((candidate) => candidate.content?.parts ?? [])
    .map((part) => part.text)
    .filter(Boolean)
    .join("");
}

function parseJson<T>(text: string | undefined, parser: (data: unknown) => T) {
  if (!text) {
    throw new Error("Gemini did not return text content.");
  }

  const payload = JSON.parse(text);
  return parser(payload);
}

function toImagePart(dataUrl: string) {
  const [header, data] = dataUrl.split(",");
  const mimeType = header.match(/data:(.*?);base64/)?.[1] ?? "image/png";

  return {
    inlineData: {
      mimeType,
      data,
    },
  };
}

function extractImageDataUrl(response: {
  candidates?: Array<{
    content?: { parts?: Array<{ inlineData?: { mimeType?: string; data?: string } }> };
  }>;
}) {
  const parts =
    response.candidates?.flatMap((candidate) => candidate.content?.parts ?? []) ??
    [];

  const imagePart = parts.find((part) => part.inlineData?.data);

  if (!imagePart?.inlineData?.data) {
    return undefined;
  }

  const mimeType = imagePart.inlineData.mimeType ?? "image/png";
  return `data:${mimeType};base64,${imagePart.inlineData.data}`;
}

export async function generateGeminiStylistResponse(input: {
  dollProfile: DollProfile;
  baseIdentity: BaseIdentity;
  currentVibe: CurrentVibe;
  message: string;
}): Promise<StylistResponse> {
  const client = createGeminiClient();

  if (!client) {
    throw new Error("Missing Gemini API key.");
  }

  const response = await client.models.generateContent({
    model: "gemini-2.5-flash",
    contents: buildStylistPrompt(input),
    config: {
      responseMimeType: "application/json",
    },
  });

  const parsed = parseJson(extractText(response), (data) => {
    const payload = data as {
      assistantMessage: string;
      styleDirection: StyleDirection;
    };

    return {
      assistantMessage: payload.assistantMessage,
      styleDirection: styleDirectionSchema.parse(payload.styleDirection),
    };
  });

  return parsed;
}

export async function generateGeminiOutfits(input: {
  dollProfile: DollProfile;
  baseIdentity: BaseIdentity;
  currentVibe: CurrentVibe;
  styleDirection: StyleDirection;
  prompt?: string;
  previewSourcePreference: PreviewTarget;
}): Promise<OutfitResponse> {
  const client = createGeminiClient();

  if (!client) {
    throw new Error("Missing Gemini API key.");
  }

  const response = await client.models.generateContent({
    model: "gemini-2.5-flash",
    contents: buildOutfitPrompt(input),
    config: {
      responseMimeType: "application/json",
    },
  });

  return parseJson(extractText(response), (data) => {
    const payload = data as {
      assistantMessage: string;
      outfits: OutfitOption[];
    };

    return {
      assistantMessage: payload.assistantMessage,
      outfits: payload.outfits.map((outfit) => outfitOptionSchema.parse(outfit)),
    };
  });
}

export async function generateGeminiPreview(input: {
  outfit: OutfitOption;
  currentVibe: CurrentVibe;
  previewTarget: PreviewTarget;
  referenceImage?: string;
}): Promise<PreviewRender> {
  const client = createGeminiClient();

  if (!client) {
    throw new Error("Missing Gemini API key.");
  }

  const contents = input.referenceImage
    ? [buildPreviewPrompt(input), toImagePart(input.referenceImage)]
    : [buildPreviewPrompt(input)];

  const response = await client.models.generateContent({
    model: "gemini-3.1-flash-image-preview",
    contents,
    config: {
      responseModalities: ["Image"],
    },
  });

  return previewRenderSchema.parse({
    id: `preview_${crypto.randomUUID()}`,
    mode: input.previewTarget,
    title: `${input.outfit.title} preview`,
    summary: "Gemini image preview generated from the current styling direction.",
    imageDataUrl: extractImageDataUrl(response),
    overlays: input.outfit.palette.map((color) => ({
      label: color,
      color: "#F7BFD2",
    })),
  });
}
