import { Config } from "@remotion/cli/config";

/**
 * PNG intermediates, not JPEG. Half of this video is 1 px hairlines, small
 * optotype letters and a heavily blurred field on near-white, which is exactly
 * the content JPEG rings around. The extra render time is under a minute.
 */
Config.setVideoImageFormat("png");

/**
 * yuv420p, not the yuvj420p a full-range source gets tagged with. Limited range
 * is what browsers and QuickTime assume; leaving it full makes the same file
 * look contrastier in some players than in others.
 */
Config.setPixelFormat("yuv420p");

Config.setCrf(18);
Config.setOverwriteOutput(true);
Config.setChromiumOpenGlRenderer("angle");
