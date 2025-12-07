"use strict";
var __templateBundle = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // template.config.ts
  var template_config_exports = {};
  __export(template_config_exports, {
    default: () => template_config_default,
    templateConfig: () => templateConfig
  });
  var templateConfig = {
    // ═══════════════════════════════════════════════════════════════════════════
    // CORE METADATA (Required)
    // ═══════════════════════════════════════════════════════════════════════════
    id: "my-workspace-template",
    name: "My Workspace Template",
    description: "A custom video template created in Daytona workspace",
    category: "entertainment",
    version: "1.0.0",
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
      remotionRender: false
      // Disabled - workspaceRender.ts handles rendering directly with bundle URL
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
      componentName: "MyFirstComposition",
      compositionId: "MyFirstComposition",
      // Must match the composition ID in Root.tsx
      supportsFrameRange: true,
      supportsDimensions: false,
      defaultFps: 30,
      defaultDuration: 900,
      // 30 seconds at 30fps
      outputFormat: "mp4"
    },
    // ═══════════════════════════════════════════════════════════════════════════
    // ASSET HANDLING (Required)
    // ═══════════════════════════════════════════════════════════════════════════
    assetHandling: {
      requiresBackgroundVideo: false,
      allowedAssetTypes: ["video", "audio", "image", "gif"],
      primaryBackgroundAsset: "backgroundClip",
      skipAssetValidation: false
    },
    // ═══════════════════════════════════════════════════════════════════════════
    // DURATION STRATEGY (Required)
    // ═══════════════════════════════════════════════════════════════════════════
    durationStrategy: {
      mode: "fixed",
      // 'fixed' | 'match-audio' | 'slide-based' | 'dynamic'
      defaultDuration: 30,
      minimumDuration: 10,
      maximumDuration: 180,
      padding: { before: 0, after: 0 }
    },
    // ═══════════════════════════════════════════════════════════════════════════
    // SETTINGS (Required)
    // ═══════════════════════════════════════════════════════════════════════════
    settings: {
      defaultDuration: 30,
      supportedPlatforms: ["tiktok", "instagram", "youtube"],
      aspectRatio: "9:16",
      resolution: "1080x1920",
      fps: 30
    },
    // ═══════════════════════════════════════════════════════════════════════════
    // TRANSFORM FUNCTION (Required)
    // Converts service results to props for your Remotion component.
    // ═══════════════════════════════════════════════════════════════════════════
    transformToRemotionProps: (results, inputs) => {
      const fps = 30;
      const defaultDurationSeconds = 30;
      const durationInFrames = defaultDurationSeconds * fps;
      return {
        durationInFrames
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
    tags: ["workspace", "custom"],
    author: "workspace-user"
  };
  var template_config_default = templateConfig;
  return __toCommonJS(template_config_exports);
})();
