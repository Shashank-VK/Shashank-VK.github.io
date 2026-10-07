import { featured, others, GITHUB_URL } from "../src/data/projects";

async function checkUrl(url: string) {
  try {
    const res = await fetch(url, {
      method: "GET",
      headers: { "User-Agent": "Portfolio-Verification/1.0" },
    });
    return { url, status: res.status, ok: res.ok };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return { url, status: 0, ok: false, error: msg };
  }
}

async function run() {
  const allUrls = new Set<string>();
  allUrls.add(GITHUB_URL);
  for (const p of featured) {
    allUrls.add(p.repoUrl);
    if (p.liveUrl) allUrls.add(p.liveUrl);
  }
  for (const o of others) {
    allUrls.add(o.repoUrl);
    if (o.liveUrl) allUrls.add(o.liveUrl);
  }

  console.log(`Checking ${allUrls.size} links...`);
  let failed = 0;
  for (const url of allUrls) {
    const res = await checkUrl(url);
    if (res.ok) {
      console.log(`PASS [${res.status}] ${url}`);
    } else {
      console.error(`FAIL [${res.status}] ${url}`);
      failed++;
    }
  }

  if (failed > 0) {
    console.error(`Link check failed: ${failed} broken link(s)`);
    process.exit(1);
  }
  console.log(`All ${allUrls.size} links verified successfully (100% HTTP 200/OK).`);
}

run();
