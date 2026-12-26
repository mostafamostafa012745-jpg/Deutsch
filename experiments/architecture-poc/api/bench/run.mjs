import { performance } from "node:perf_hooks";

import { startFastifyServer } from "../src/fastify.mjs";
import { startNestNodeServer } from "../src/nest-node.mjs";

async function benchmark(name, startServer) {
  const beforeRss = process.memoryUsage().rss;
  const server = await startServer();

  try {
    for (let i = 0; i < 400; i += 1) {
      const response = await fetch(`${server.url}/v1/health`);
      if (!response.ok) throw new Error(`${name} warmup returned ${response.status}`);
      await response.arrayBuffer();
    }

    const durationMs = 1800;
    const concurrency = 24;
    const latencies = [];
    let requests = 0;
    let failures = 0;
    const stopAt = performance.now() + durationMs;

    await Promise.all(Array.from({ length: concurrency }, async () => {
      while (performance.now() < stopAt) {
        const started = performance.now();
        try {
          const response = await fetch(`${server.url}/v1/health`);
          await response.arrayBuffer();
          if (!response.ok) failures += 1;
          else {
            requests += 1;
            latencies.push(performance.now() - started);
          }
        } catch {
          failures += 1;
        }
      }
    }));

    latencies.sort((a, b) => a - b);
    const percentile = (p) => latencies.length
      ? Number(latencies[Math.min(latencies.length - 1, Math.floor((p / 100) * latencies.length))].toFixed(2))
      : null;

    const result = {
      adapter: name,
      durationMs,
      concurrency,
      requests,
      failures,
      requestsPerSecond: Number((requests / (durationMs / 1000)).toFixed(1)),
      latencyMs: {
        p50: percentile(50),
        p95: percentile(95),
        p99: percentile(99)
      },
      processRssDeltaMiB: Number(((process.memoryUsage().rss - beforeRss) / 1024 / 1024).toFixed(1))
    };

    console.log(JSON.stringify(result));
    if (failures > 0 || requests === 0) {
      throw new Error(`${name} benchmark had failures or no successful requests`);
    }
    return result;
  } finally {
    await server.close();
  }
}

console.log("Informational microbenchmark only; shared CI runners are noisy and results are not a production capacity claim.");
const results = [];
results.push(await benchmark("nestjs-node", startNestNodeServer));
results.push(await benchmark("fastify", startFastifyServer));

console.log(JSON.stringify({
  comparison: "informational",
  node: process.version,
  results
}, null, 2));
