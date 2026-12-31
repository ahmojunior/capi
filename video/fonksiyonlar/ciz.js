// video.html'i kare kare çizer ve ses ile birleştirir.
//   node ciz.js                 -> out/mikey-fonksiyonlar.mp4
//   node ciz.js --kare 12,45.5  -> out/kare-*.png (kontrol için)
const { chromium } = require("playwright");
const { spawn, execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const out = path.join(__dirname, "out");
const tl = JSON.parse(fs.readFileSync(path.join(out, "zaman.json"), "utf8"));
const WORKERS = 4;

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on("pageerror", e => { console.error(e.message); process.exit(1); });
  await page.goto("file://" + path.join(__dirname, "video.html"));
  await page.evaluate(async t => {
    window.setTimeline(t);
    const faces = [...document.fonts];
    await Promise.all(faces.map(f => f.load()));
  }, tl);
  return page;
}

async function segment(browser, n, from, to) {
  const page = await openPage(browser);
  const cdp = await page.context().newCDPSession(page);
  const file = path.join(out, `parca-${n}.mp4`);
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(tl.fps), "-i", "-",
    "-c:v", "libx264", "-preset", "medium", "-crf", "22", "-pix_fmt", "yuv420p", file], { stdio: ["pipe", "inherit", "inherit"] });
  for (let i = from; i < to; i++) {
    await page.evaluate(t => window.render(t), i / tl.fps);
    const { data } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 92, optimizeForSpeed: true });
    if (!ff.stdin.write(Buffer.from(data, "base64"))) await new Promise(r => ff.stdin.once("drain", r));
    if ((i - from) % 600 === 0) console.log(`parça ${n}: ${i - from}/${to - from}`);
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on("close", code => code ? rej(new Error("ffmpeg " + code)) : res()));
  await page.close();
  return file;
}

(async () => {
  const browser = await chromium.launch();
  const k = process.argv.indexOf("--kare");
  if (k > 0) {
    const page = await openPage(browser);
    for (const t of process.argv[k + 1].split(",").map(Number)) {
      await page.evaluate(x => window.render(x), t);
      await page.screenshot({ path: path.join(out, `kare-${t}.png`) });
    }
  } else {
    const total = Math.floor(tl.duration * tl.fps), size = Math.ceil(total / WORKERS);
    const parts = await Promise.all([...Array(WORKERS).keys()].map(n => segment(browser, n, n * size, Math.min(total, (n + 1) * size))));
    fs.writeFileSync(path.join(out, "liste.txt"), parts.map(p => `file '${p}'`).join("\n"));
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", path.join(out, "liste.txt"),
      "-i", path.join(out, "ses.wav"), "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-ar", "44100", "-shortest",
      "-movflags", "+faststart", path.join(out, "mikey-fonksiyonlar.mp4")], { stdio: "inherit" });
    parts.forEach(p => fs.unlinkSync(p));
    fs.unlinkSync(path.join(out, "liste.txt"));
  }
  await browser.close();
})();
