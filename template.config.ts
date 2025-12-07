/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║                    WORKSPACE TEMPLATE CONFIGURATION                          ║
 * ║                                                                              ║
 * ║  This file defines how your Remotion template interacts with the backend     ║
 * ║  services orchestrator. The orchestrator reads this config and executes      ║
 * ║  Lambda microservices in a Directed Acyclic Graph (DAG) based on your        ║
 * ║  service requirements and dependencies.                                      ║
 * ║                                                                              ║
 * ║  HOW TO USE THIS FILE:                                                       ║
 * ║  1. Enable services by setting them to `true` in `requiredServices`          ║
 * ║  2. Uncomment and configure the corresponding service config section         ║
 * ║  3. Define dependencies in `serviceDependencies` for execution order         ║
 * ║  4. Implement `transformToRemotionProps` to map results to your component    ║
 * ║                                                                              ║
 * ║  REFERENCE: packages/pipeline-backend/src/types/standardTemplateConfig.ts    ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 *
 * @fileoverview Template configuration for Daytona workspace video generation
 * @author Bluma Platform
 * @version 1.0.0
 *
 * ┌─────────────────────────────────────────────────────────────────────────────┐
 * │ SERVICE ORCHESTRATION OVERVIEW                                              │
 * ├─────────────────────────────────────────────────────────────────────────────┤
 * │                                                                             │
 * │  The orchestrator executes services in this general flow:                   │
 * │                                                                             │
 * │  ┌──────────────────┐                                                       │
 * │  │ Script/Text Gen  │─────┬──────────────────────────┐                      │
 * │  └──────────────────┘     │                          │                      │
 * │                           ▼                          ▼                      │
 * │  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐           │
 * │  │ Voice Generation │  │  GIF Generation  │  │ Image Generation │           │
 * │  └──────────────────┘  └──────────────────┘  └──────────────────┘           │
 * │           │                    │                     │                      │
 * │           ▼                    │                     ▼                      │
 * │  ┌──────────────────┐          │            ┌──────────────────┐            │
 * │  │Background Process│          │            │ Image-to-Video   │            │
 * │  └──────────────────┘          │            └──────────────────┘            │
 * │           │                    │                     │                      │
 * │           └────────────────────┴─────────────────────┘                      │
 * │                                │                                            │
 * │                                ▼                                            │
 * │                       ┌──────────────────┐                                  │
 * │                       │  Remotion Render │                                  │
 * │                       └──────────────────┘                                  │
 * │                                                                             │
 * │  Services without dependencies run in PARALLEL. Add dependencies to        │
 * │  enforce sequential execution when needed.                                  │
 * │                                                                             │
 * └─────────────────────────────────────────────────────────────────────────────┘
 */

// ═══════════════════════════════════════════════════════════════════════════════
// TYPE DEFINITIONS (Inline for workspace portability)
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Service requirements - enable/disable each microservice
 * Set to `true` to enable, `false` to disable
 */
interface ServiceRequirements {
  /** AI script/dialogue generation using Gemini or Claude */
  scriptGeneration?: boolean;
  /** Custom AI text generation with user-defined JSON schema */
  textGeneration?: boolean;
  /** Text-to-speech audio generation via ElevenLabs */
  voiceGeneration?: boolean;
  /** Generate image prompts from context (for downstream image generation) */
  imagePromptGeneration?: boolean;
  /** Generate structured JSON parameters for Nano Pro image models */
  structuredImagePromptGeneration?: boolean;
  /** AI image generation (DALL-E 3, Seedream-4, Nano Banana) */
  imageGeneration?: boolean;
  /** Generate multiple images from an array of prompts */
  bulkImageGeneration?: boolean;
  /** Search and download GIFs from Giphy */
  gifGeneration?: boolean;
  /** Search Pinterest for images */
  pinterestSearch?: boolean;
  /** Retrieve assets from pre-approved collections */
  assetCollectionRetrieval?: boolean;
  /** Retrieve stock images from Pexels */
  pexelsImageRetrieval?: boolean;
  /** Extract frames from video files */
  frameExtraction?: boolean;
  /** Generate social media captions with hashtags */
  captionGeneration?: boolean;
  /** Select and process background video (Minecraft, Roblox, etc.) */
  backgroundProcessing?: boolean;
  /** HeyGen Avatar IV video with voice */
  ugcVideoGeneration?: boolean;
  /** HeyGen Avatar IV video without speech (silence mode) */
  ugcVideoGenerationNoSpeech?: boolean;
  /** Convert image to video (Veo 3, Sora 2, Hailuo, Kling) */
  imageToVideoGeneration?: boolean;
  /** Full HeyGen avatar video generation */
  heygenAvatarGeneration?: boolean;
  /** AI video from text prompt (Sora, Runway, Kling) */
  aiVideoGeneration?: boolean;
  /** Final Remotion video render - ALWAYS enabled */
  remotionRender?: boolean;
}

/**
 * Service dependencies - defines DAG execution order
 * Key: service name, Value: array of services that must complete first
 */
type ServiceDependencies = {
  [K in keyof ServiceRequirements]?: (keyof ServiceRequirements)[];
};

/**
 * Results from service execution - passed to transformToRemotionProps
 */
interface ServiceResults {
  /** Script generation results */
  scriptGeneration?: {
    scripts?: Array<{
      speaker?: string;
      character?: string;
      text: string;
      emotion?: string;
      action?: string;
      gifKeyword?: string;
    }>;
    rawOutput?: any;
  };
  /** Voice generation results - array of audio files with metadata */
  voiceGeneration?: Array<{
    audioUrl: string;
    duration: number;
    speaker?: string;
    text?: string;
  }>;
  /** GIF generation results */
  gifGeneration?: Array<{
    url: string;
    keyword: string;
    width?: number;
    height?: number;
  }>;
  /** Background video processing results */
  backgroundProcessing?: {
    videoUrl: string;
    duration: number;
    format: string;
  };
  /** Image generation results */
  imageGeneration?: Array<{
    imageUrl: string;
    prompt?: string;
    nodeId?: string;
  }>;
  /** Image-to-video generation results */
  imageToVideoGeneration?: {
    videoUrl: string;
    duration: number;
  };
  /** Caption generation results */
  captionGeneration?: {
    caption: string;
    hashtags: string[];
  };
  /** Text generation results (custom schema) */
  textGeneration?: any;
  /** Asset collection results */
  assetCollectionRetrieval?: Array<{
    assetUrl: string;
    assetType: string;
    collectionId: string;
  }>;
  /** Total audio duration in seconds */
  totalAudioDuration?: number;
}

/**
 * Full template configuration interface
 */
interface StandardTemplateConfig {
  // Core metadata
  id: string;
  name: string;
  description: string;
  category: 'entertainment' | 'promotional' | 'educational' | 'informational';
  version?: string;
  tags?: string[];
  author?: string;

  // Service orchestration
  requiredServices: ServiceRequirements;
  serviceDependencies?: ServiceDependencies;

  // Remotion rendering config
  remotion: {
    componentName: string;
    compositionId: string;
    supportsFrameRange: boolean;
    supportsDimensions: boolean;
    defaultFps?: number;
    defaultDuration?: number;
    outputFormat?: 'mp4' | 'webm' | 'gif';
  };

  // Asset handling
  assetHandling: {
    requiresBackgroundVideo: boolean;
    allowedAssetTypes: ('video' | 'audio' | 'image' | 'gif')[];
    primaryBackgroundAsset?: string;
    skipAssetValidation?: boolean;
  };

  // Duration strategy
  durationStrategy: {
    mode: 'fixed' | 'match-audio' | 'slide-based' | 'dynamic';
    defaultDuration: number;
    minimumDuration?: number;
    maximumDuration?: number;
    padding?: { before?: number; after?: number };
  };

  // General settings
  settings: {
    defaultDuration: number;
    supportedPlatforms: string[];
    aspectRatio?: string;
    resolution?: string;
    fps?: number;
  };

  // Service-specific configs (add when enabling services)
  scriptConfig?: ScriptConfig;
  voiceConfig?: VoiceConfig;
  gifConfig?: GifConfig;
  backgroundProcessingConfig?: BackgroundProcessingConfig;
  imageConfigs?: ImageConfig[];
  imageToVideoConfig?: ImageToVideoConfig;
  assetCollectionConfig?: AssetCollectionConfig;
  captionConfig?: CaptionConfig;
  heygenAvatarConfig?: HeygenAvatarConfig;
  aiVideoGenerationConfig?: AIVideoGenerationConfig;
  textGenerationConfig?: TextGenerationConfig;

  // Transform function - converts service results to Remotion props
  transformToRemotionProps: (results: ServiceResults, inputs?: any) => any;
}

// ─────────────────────────────────────────────────────────────────────────────
// SERVICE CONFIG TYPE DEFINITIONS
// ─────────────────────────────────────────────────────────────────────────────

interface ScriptConfig {
  systemPrompt: string;
  generationPrompt: string;
  model?: 'gemini' | 'gemini-2.5-flash' | 'gemini-2.5-pro' | 'claude' | 'claude-sonnet';
  maxTokens?: number;
  temperature?: number;
  exampleOutputs?: any[];
  constraints?: string[];
}

interface VoiceConfig {
  characters?: Array<{ name: string; personality?: string; description?: string }>;
  voiceSettings?: { [name: string]: { voiceId: string; voiceName?: string; settings?: any } };
  defaultVoice?: string;
  removeAsterisks?: boolean;
  audioFormat?: 'mp3' | 'wav' | 'ogg';
  sampleRate?: 22050 | 44100;
}

interface GifConfig {
  count: number;
  selectionMode?: 'random' | 'custom';
  customLineIndices?: number[];
  rating?: 'g' | 'pg' | 'pg-13' | 'r';
}

interface BackgroundProcessingConfig {
  videoCategory: 'minecraft' | 'roblox' | 'satisfying' | 'parkour' | 'mixed' | 'asmr' | 'gaming';
  durationMode: 'fixed' | 'match-audio';
  randomStart?: boolean;
  outputFormat?: 'mp4' | 'webm';
  fixedDuration?: number;
}

interface ImageConfig {
  nodeId: string;
  model: 'dalle-3' | 'seedream-4' | 'nano-banana' | 'nano-banana-pro' | 'midjourney';
  promptField?: string;
  staticPrompt?: string;
  targetField?: string;
  size?: '256x256' | '512x512' | '1024x1024' | '1024x1792' | '1792x1024';
  quality?: 'standard' | 'hd';
  count?: number;
  style?: 'vivid' | 'natural';
}

interface ImageToVideoConfig {
  model: 'veo-3' | 'sora-2-pro' | 'hailuo-2.3' | 'kling-v1' | 'kling-v1.6' | 'runway-gen3';
  imageSource: 'imageGeneration' | 'assetCollection' | 'upload';
  duration?: number;
  resolution?: '720p' | '1080p' | '4k';
  aspectRatio?: '16:9' | '9:16' | '1:1' | '4:3';
  promptSource?: 'script' | 'custom' | 'imageGeneration';
  customPrompt?: string;
  motionIntensity?: 'low' | 'medium' | 'high';
  cameraMovement?: 'static' | 'subtle' | 'dynamic' | 'cinematic';
}

interface AssetCollectionConfig {
  collections: Array<{ collectionId: string; count?: number; assetType?: 'image' | 'video' | 'audio' }>;
  shuffle?: boolean;
}

interface CaptionConfig {
  prompt: string;
  includeHashtags?: boolean;
  hashtagCount?: number;
  platform?: 'tiktok' | 'instagram' | 'youtube' | 'twitter';
  maxLength?: number;
}

interface HeygenAvatarConfig {
  quality?: 'low' | 'medium' | 'high';
  avatarId?: string;
  videoParams?: { orientation?: 'portrait' | 'landscape' | 'square'; fit?: string; resolution?: string };
  background?: { type: 'color' | 'image' | 'video' | 'transparent'; value?: string };
  enhanceImage?: boolean;
}

interface AIVideoGenerationConfig {
  model: 'sora-2-pro' | 'runway-gen3' | 'kling-v1' | 'kling-v1.6' | 'pika-2.0';
  duration?: number;
  aspectRatio?: '16:9' | '9:16' | '1:1';
  resolution?: 'standard' | 'high' | '4k';
  promptSource?: 'script' | 'custom' | 'textGeneration';
  customPrompt?: string;
  style?: string;
}

interface TextGenerationConfig {
  systemPrompt: string;
  generationPrompt: string;
  model?: 'gemini' | 'claude';
  outputSchema?: string;
  maxTokens?: number;
  temperature?: number;
}

// ═══════════════════════════════════════════════════════════════════════════════
// TEMPLATE CONFIGURATION - EDIT BELOW
// ═══════════════════════════════════════════════════════════════════════════════

export const templateConfig: StandardTemplateConfig = {
  // ═══════════════════════════════════════════════════════════════════════════
  // CORE METADATA (Required)
  // ═══════════════════════════════════════════════════════════════════════════

  id: 'my-workspace-template',
  name: 'My Workspace Template',
  description: 'A custom video template created in Daytona workspace',
  category: 'entertainment',
  version: '1.0.0',

  // ═══════════════════════════════════════════════════════════════════════════
  // SERVICE REQUIREMENTS
  // Enable services by setting to `true`. Must provide corresponding config.
  // ═══════════════════════════════════════════════════════════════════════════
  requiredServices: {
    scriptGeneration: false,
    textGeneration: false,
    voiceGeneration: false,
    imagePromptGeneration: false,
    structuredImagePromptGeneration: false,
    imageGeneration: false,
    bulkImageGeneration: false,
    gifGeneration: false,
    pinterestSearch: false,
    assetCollectionRetrieval: false,
    pexelsImageRetrieval: false,
    frameExtraction: false,
    backgroundProcessing: false,
    ugcVideoGeneration: false,
    ugcVideoGenerationNoSpeech: false,
    imageToVideoGeneration: false,
    heygenAvatarGeneration: false,
    aiVideoGeneration: false,
    captionGeneration: false,
    remotionRender: false,  // Disabled - workspaceRender.ts handles rendering directly with bundle URL
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SERVICE DEPENDENCIES (DAG)
  // Services run in PARALLEL by default. Add dependencies for sequential execution.
  // ═══════════════════════════════════════════════════════════════════════════
  serviceDependencies: {
    // Example patterns (uncomment as needed):
    // voiceGeneration: ['scriptGeneration'],
    // gifGeneration: ['scriptGeneration'],
    // backgroundProcessing: ['voiceGeneration'],
    // remotionRender: ['voiceGeneration', 'gifGeneration', 'backgroundProcessing'],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // REMOTION CONFIG (Required)
  // ═══════════════════════════════════════════════════════════════════════════
  remotion: {
    componentName: 'MyFirstComposition',
    compositionId: 'MyFirstComposition',  // Must match the composition ID in Root.tsx
    supportsFrameRange: true,
    supportsDimensions: false,
    defaultFps: 30,
    defaultDuration: 900,  // 30 seconds at 30fps
    outputFormat: 'mp4',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ASSET HANDLING (Required)
  // ═══════════════════════════════════════════════════════════════════════════
  assetHandling: {
    requiresBackgroundVideo: false,
    allowedAssetTypes: ['video', 'audio', 'image', 'gif'],
    primaryBackgroundAsset: 'backgroundClip',
    skipAssetValidation: false,
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // DURATION STRATEGY (Required)
  // ═══════════════════════════════════════════════════════════════════════════
  durationStrategy: {
    mode: 'fixed',  // 'fixed' | 'match-audio' | 'slide-based' | 'dynamic'
    defaultDuration: 30,
    minimumDuration: 10,
    maximumDuration: 180,
    padding: { before: 0, after: 0 },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SETTINGS (Required)
  // ═══════════════════════════════════════════════════════════════════════════
  settings: {
    defaultDuration: 30,
    supportedPlatforms: ['tiktok', 'instagram', 'youtube'],
    aspectRatio: '9:16',
    resolution: '1080x1920',
    fps: 30,
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRANSFORM FUNCTION (Required)
  // Converts service results to props for your Remotion component.
  // ═══════════════════════════════════════════════════════════════════════════
  transformToRemotionProps: (results: ServiceResults, inputs?: any) => {
    const fps = 30;
    const defaultDurationSeconds = 30;
    const durationInFrames = defaultDurationSeconds * fps;

    return {
      durationInFrames,
      // Add your custom props here based on enabled services...
    };
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SERVICE CONFIGS (Uncomment when enabling services)
  // ═══════════════════════════════════════════════════════════════════════════

  /*
  scriptConfig: {
    systemPrompt: 'You are a creative video script writer...',
    generationPrompt: 'Create a script about: {contextPrompt}',
    model: 'gemini-2.5-flash',
    maxTokens: 2000,
    temperature: 0.8,
  },
  */

  /*
  voiceConfig: {
    characters: [{ name: 'Narrator', personality: 'professional' }],
    voiceSettings: {
      'Narrator': { voiceId: 'YOUR_VOICE_ID', voiceName: 'Rachel' }
    },
    defaultVoice: 'Narrator',
    removeAsterisks: true,
    audioFormat: 'mp3',
  },
  */

  /*
  gifConfig: {
    count: 3,
    selectionMode: 'random',
  },
  */

  /*
  backgroundProcessingConfig: {
    videoCategory: 'minecraft',
    durationMode: 'match-audio',
    randomStart: true,
    outputFormat: 'mp4',
  },
  */

  /*
  imageConfigs: [{
    nodeId: 'main-image',
    model: 'dalle-3',
    promptField: 'imagePrompt',
    size: '1024x1024',
    quality: 'hd',
  }],
  */

  /*
  imageToVideoConfig: {
    model: 'veo-3',
    imageSource: 'imageGeneration',
    duration: 5,
    resolution: '1080p',
    aspectRatio: '9:16',
  },
  */

  /*
  captionConfig: {
    prompt: 'Create a TikTok caption for: {contextPrompt}',
    includeHashtags: true,
    hashtagCount: 5,
  },
  */

  tags: ['workspace', 'custom'],
  author: 'workspace-user',
};

export default templateConfig;
