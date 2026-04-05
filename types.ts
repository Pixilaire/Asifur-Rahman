
export enum Language {
  EN = "EN",
  BN = "BN", // Bengali
  HI = "HI", // Hindi
  ES = "ES", // Spanish
}

export enum OutputFormat {
  SVG = "SVG",
  PDF = "PDF",
  EPS = "EPS",
}

export interface UploadedFile {
  id: string;
  file: File;
  name: string;
  size: number;
  previewUrl: string;
  status: "queued" | "processing" | "completed" | "error";
  progress: number;
  vectorPreviewContent: string;
  options: {
    smoothing: boolean;
    colorReduction: boolean;
    outputFormat: OutputFormat;
  };
}

export type Translations = Record<string, string>;
export type LanguagePack = Record<Language, Translations>;
