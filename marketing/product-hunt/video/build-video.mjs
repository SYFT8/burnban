import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "source");
const audioDir = join(source, "audio");
const segmentDir = join(source, "segments");
const narration = JSON.parse(readFileSync(join(source, "narration.json"), "utf8"));

mkdirSync(audioDir, { recursive: true });
rmSync(segmentDir, { recursive: true, force: true });
mkdirSync(segmentDir, { recursive: true });

function run(command, args, options = {}) {
  execFileSync(command, args, { stdio: "inherit", ...options });
}

function probeDuration(path) {
  return Number(execFileSync("ffprobe", [
    "-v", "error",
    "-show_entries", "format=duration",
    "-of", "default=noprint_wrappers=1:nokey=1",
    path,
  ], { encoding: "utf8" }).trim());
}

function timestamp(seconds) {
  const ms = Math.max(0, Math.round(seconds * 1000));
  const hours = Math.floor(ms / 3_600_000);
  const minutes = Math.floor((ms % 3_600_000) / 60_000);
  const secs = Math.floor((ms % 60_000) / 1000);
  const millis = ms % 1000;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")},${String(millis).padStart(3, "0")}`;
}

function sentences(text) {
  return text.match(/[^.!?]+[.!?]+(?:[”'\"]+)?|[^.!?]+$/g)?.map(part => part.trim()) || [text];
}

const segments = [];
for (const item of narration) {
  const id = String(item.scene).padStart(2, "0");
  const image = join(source, `scene-${id}.png`);
  const audio = join(audioDir, `scene-${id}.aiff`);
  const video = join(segmentDir, `scene-${id}.mp4`);

  run("say", ["-v", "Daniel", "-r", "190", "-o", audio, item.text]);
  const audioDuration = probeDuration(audio);
  const duration = audioDuration + 1.05;
  const fadeOutAt = Math.max(0.4, duration - 0.35);
  const audioFadeAt = Math.max(0.5, audioDuration + 0.35);

  run("ffmpeg", [
    "-hide_banner", "-loglevel", "error", "-y",
    "-loop", "1", "-framerate", "30", "-i", image,
    "-i", audio,
    "-filter_complex",
    `[0:v]scale=1920:1080,format=yuv420p,fade=t=in:st=0:d=0.32,fade=t=out:st=${fadeOutAt.toFixed(3)}:d=0.35[v];` +
    `[1:a]adelay=350|350,apad=pad_dur=1.2,afade=t=in:st=0.35:d=0.12,afade=t=out:st=${audioFadeAt.toFixed(3)}:d=0.25[a]`,
    "-map", "[v]", "-map", "[a]",
    "-t", duration.toFixed(3),
    "-r", "30",
    "-c:v", "libx264", "-preset", "medium", "-crf", "18",
    "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
    "-movflags", "+faststart",
    video,
  ]);

  segments.push({ ...item, video, audioDuration, duration: probeDuration(video) });
}

const concatFile = join(segmentDir, "concat.txt");
writeFileSync(concatFile, segments.map(item => `file '${item.video.replaceAll("'", "'\\''")}'`).join("\n") + "\n");
const clean = join(here, "burnban-product-hunt-launch-master.mp4");
run("ffmpeg", [
  "-hide_banner", "-loglevel", "error", "-y",
  "-f", "concat", "-safe", "0", "-i", concatFile,
  "-c", "copy", "-movflags", "+faststart", clean,
]);

let cue = 1;
let offset = 0;
let srt = "";
for (const item of segments) {
  const parts = sentences(item.text);
  const weights = parts.map(part => part.split(/\s+/).length);
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  let local = offset + 0.35;
  for (let index = 0; index < parts.length; index += 1) {
    const span = item.audioDuration * (weights[index] / totalWeight);
    const end = Math.min(offset + item.duration - 0.18, local + span);
    srt += `${cue}\n${timestamp(local)} --> ${timestamp(end)}\n${parts[index]}\n\n`;
    cue += 1;
    local = end;
  }
  offset += item.duration;
}

const srtPath = join(here, "burnban-product-hunt-launch.srt");
writeFileSync(srtPath, srt);
const final = join(here, "burnban-product-hunt-launch.mp4");
run("ffmpeg", [
  "-hide_banner", "-loglevel", "error", "-y",
  "-i", clean,
  "-map", "0:v:0", "-map", "0:a:0",
  "-c:v", "copy",
  "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
  "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
  "-movflags", "+faststart",
  final,
]);

const silent = join(here, "burnban-product-hunt-launch-no-voice.mp4");
run("ffmpeg", [
  "-hide_banner", "-loglevel", "error", "-y",
  "-i", clean, "-map", "0:v:0", "-c:v", "copy", "-an", "-movflags", "+faststart", silent,
]);

const poster = join(here, "burnban-product-hunt-poster.jpg");
run("ffmpeg", [
  "-hide_banner", "-loglevel", "error", "-y",
  "-i", join(here, "..", "provider-upload", "01-hook.png"),
  "-vf", "scale=1280:-2,crop=1280:720:(in_w-out_w)/2:(in_h-out_h)/2",
  "-q:v", "2", poster,
]);

copyFileSync(join(source, "narration.json"), join(here, "narration.json"));
rmSync(clean, { force: true });
rmSync(audioDir, { recursive: true, force: true });
rmSync(segmentDir, { recursive: true, force: true });
console.log(`Built launch video: ${probeDuration(final).toFixed(1)} seconds.`);
