import defaultCv from "./defaultCv";
import localisation from "./localisation";

export const STORAGE_KEY = "cv_builder_data"
export const CURRENT_VERSION = "0.1.0"
export const DEFAULT_DATA = defaultCv;
export const DEFAULT_THEME = "blue";
export const DEFAULT_LANG = "en";
export const SUPPORTED_THEMES = ["blue", "green", "teal", "navy", "red", "burgundy", "amber", "gray"];
export const SUPPORTED_LANGS = Object.keys(localisation)