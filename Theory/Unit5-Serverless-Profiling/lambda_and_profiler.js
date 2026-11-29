const { performance } = require("perf_hooks");

let isContainerWarm = false;

async function lambdaHandler(event) {
  const start = performance.now();
  const coldStart = !isContainerWarm;
  if (coldStart) {
    // Simulated runtime + dependency bootstrap cost
    await new Promise((r) => setTimeout(r, 40));
    isContainerWarm = true;
  }
  return {
    statusCode: 200,
    coldStart,
    durationMs: Number((performance.now() - start).toFixed(2)),
    payload: { student: "Avnish Bhatt", sapId: "590016871", input: event }
  };
}

function benchmarkLookups(size = 20_000, queries = 1_000) {
  const arr = Array.from({ length: size }, (_, i) => ({ id: i, sapId: `5900${i}` }));
  const map = new Map(arr.map((item) => [item.id, item]));
  const targets = Array.from({ length: queries }, (_, i) => (i * 19) % size);

  const t1 = performance.now();
  for (const id of targets) arr.find((x) => x.id === id);
  const arrayMs = performance.now() - t1;

  const t2 = performance.now();
  for (const id of targets) map.get(id);
  const mapMs = performance.now() - t2;

  return {
    records: size,
    queries,
    arrayFindMs: Number(arrayMs.toFixed(3)),
    mapGetMs: Number(mapMs.toFixed(3))
  };
}

if (require.main === module) {
  (async () => {
    console.log("Invocation 1 (Cold Start):", await lambdaHandler({ route: "/hello" }));
    console.log("Invocation 2 (Warm Start):", await lambdaHandler({ route: "/hello" }));
    console.log("CPU Lookup Benchmark:", benchmarkLookups());
  })();
}

module.exports = { lambdaHandler, benchmarkLookups };
