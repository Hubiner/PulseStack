import assert from "node:assert/strict";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

function runTest(name, fn) {
  return Promise.resolve()
    .then(fn)
    .then(() => {
      console.log(`PASS ${name}`);
    })
    .catch((error) => {
      console.error(`FAIL ${name}`);
      throw error;
    });
}

async function loadSiteState() {
  const modulePath = path.resolve("src/scripts/site-state.js");

  try {
    return require(modulePath);
  } catch {
    assert.fail("src/scripts/site-state.js deve existir e exportar o estado reutilizável do site");
  }
}

await runTest("getDashboardState limita cenário e expõe dados esperados", async () => {
  const { getDashboardState } = await loadSiteState();
  const state = getDashboardState("overview", 9);

  assert.equal(state.title, "Overview");
  assert.equal(state.period, "últimos 90 dias");
  assert.equal(state.stats.length, 3);
  assert.equal(state.activity.length, 3);
  assert.equal(state.chart.length, 8);
});

await runTest("getPricingMetadata retorna rótulos corretos para cobrança anual", async () => {
  const { getPricingMetadata } = await loadSiteState();
  const pricing = getPricingMetadata(true);

  assert.deepEqual(pricing, {
    ariaLabel: "Alternar para cobrança mensal",
    suffix: "/mês no anual",
  });
});

await runTest("getThemeLabel troca o texto do botão conforme o tema", async () => {
  const { getThemeLabel } = await loadSiteState();

  assert.equal(getThemeLabel("light"), "Modo escuro");
  assert.equal(getThemeLabel("dark"), "Modo claro");
});
