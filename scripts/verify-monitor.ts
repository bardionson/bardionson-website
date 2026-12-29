import assert from "node:assert/strict";
import { extractGallerySeedData, SHARED_CONTRACTS } from "../src/lib/monitor/seed";
import { renderDigestEmail } from "../src/lib/monitor/email";
import {
  createSessionCookieValue,
  verifyAdminPassword,
  verifySessionCookieValue,
} from "../src/lib/monitor/auth";
import type { MonitorEvent } from "../src/lib/monitor/types";

function main() {
  // 1. Verify gallery seed extraction
  const { wallets, projects } = extractGallerySeedData();
  console.log(`Seed wallets: ${wallets.length}`);
  console.log(`Seed projects: ${projects.length}`);

  let totalTokens = 0;
  for (const p of projects) {
    if (p.token_ids) totalTokens += p.token_ids.length;
    if (p.contract_address && SHARED_CONTRACTS.has(p.contract_address.toLowerCase())) {
      assert.equal(
        p.is_shared_contract,
        true,
        `Shared contract ${p.contract_address} (${p.name}) must have is_shared_contract=true`
      );
      assert.ok(
        Array.isArray(p.token_ids) && p.token_ids.length > 0,
        `Shared contract ${p.name} must be scoped with non-empty token_ids`
      );
    }
    assert.notEqual(
      p.slug,
      "superrare",
      "Synthetic 'superrare' slug must not be used for OpenSea collection polling"
    );
    assert.notEqual(
      p.slug,
      "async-art",
      "Synthetic 'async-art' slug must not be used for OpenSea collection polling"
    );
  }
  assert.ok(wallets.length >= 2, "Expected at least 2 seeded wallets");
  assert.ok(projects.length >= 30, "Expected at least 30 seeded projects");
  assert.ok(totalTokens >= 2000, `Expected >= 2000 tracked tokens, got ${totalTokens}`);
  console.log(`Total tracked tokens: ${totalTokens} (all shared contracts properly scoped)`);

  // 2. Verify digest email rendering
  const mockEvents: MonitorEvent[] = [
    {
      id: 1,
      event_key: "test:sale:1",
      event_type: "sale",
      marketplace: "SuperRare",
      chain: "ethereum",
      project_id: 1,
      project_name: "SuperRare V1",
      contract_address: "0x41a322b28d0ff354040e2cbc676f0320d8c8850d",
      token_id: "1023",
      token_name: "Digital Anomaly",
      image_url: "/images/nfts/test.png",
      price_amount: 1.5,
      price_currency: "ETH",
      price_usd: null,
      maker_address: "0x72774bc572ef9a2dff47c3f8cc200dc2fe3830c0",
      taker_address: "0x1111111111111111111111111111111111111111",
      matched_wallet: "0x72774bc572ef9a2dff47c3f8cc200dc2fe3830c0",
      tx_hash: "0xabc",
      marketplace_url: "https://superrare.com/artwork/eth/0x41a322b28d0ff354040e2cbc676f0320d8c8850d/1023",
      occurred_at: "2026-12-26T12:00:00.000Z",
      detected_at: "2026-12-26T12:05:00.000Z",
      emailed_at: null,
    },
    {
      id: 2,
      event_key: "test:listing:1",
      event_type: "listing",
      marketplace: "Objkt",
      chain: "tezos",
      project_id: 2,
      project_name: "Tezos Editions",
      contract_address: "KT1abc",
      token_id: "42",
      token_name: "Colorform Study",
      image_url: null,
      price_amount: 25,
      price_currency: "XTZ",
      price_usd: null,
      maker_address: "tz1TestAddress12345678901234567890123",
      taker_address: null,
      matched_wallet: null,
      tx_hash: "op123",
      marketplace_url: "https://objkt.com/tokens/KT1abc/42",
      occurred_at: "2026-12-26T11:50:00.000Z",
      detected_at: "2026-12-26T12:05:00.000Z",
      emailed_at: null,
    },
    {
      id: 3,
      event_key: "test:offer:1",
      event_type: "offer",
      marketplace: "OpenSea",
      chain: "ethereum",
      project_id: 3,
      project_name: "Color Magic Planets",
      contract_address: "0xa7d8d9ef8d8ce8992df33d8b8cf4aebabd5bd270",
      token_id: "58000254",
      token_name: "Color Magic Planets #254",
      image_url: "https://fmxqa9jjugng70wj.public.blob.vercel-storage.com/test.png",
      price_amount: 0.25,
      price_currency: "WETH",
      price_usd: null,
      maker_address: "0x2222222222222222222222222222222222222222",
      taker_address: null,
      matched_wallet: null,
      tx_hash: null,
      marketplace_url: "https://opensea.io/assets/ethereum/0xa7d8d9ef8d8ce8992df33d8b8cf4aebabd5bd270/58000254",
      occurred_at: "2026-12-26T11:40:00.000Z",
      detected_at: "2026-12-26T12:05:00.000Z",
      emailed_at: null,
    },
    {
      id: 4,
      event_key: "test:bid:1",
      event_type: "bid",
      marketplace: "SuperRare",
      chain: "ethereum",
      project_id: 1,
      project_name: "SuperRare V2",
      contract_address: "0xb932a70a57673d89f4acffbe830e8ed7f75fb9e0",
      token_id: "11306",
      token_name: "Convergence I",
      image_url: null,
      price_amount: 0.8,
      price_currency: "ETH",
      price_usd: null,
      maker_address: "0x3333333333333333333333333333333333333333",
      taker_address: null,
      matched_wallet: null,
      tx_hash: "0xdef",
      marketplace_url: "https://superrare.com/artwork/eth/0xb932a70a57673d89f4acffbe830e8ed7f75fb9e0/11306",
      occurred_at: "2026-12-26T11:30:00.000Z",
      detected_at: "2026-12-26T12:05:00.000Z",
      emailed_at: null,
    },
  ];
  const email = renderDigestEmail(mockEvents);
  assert.ok(email.subject.includes("1 sale"), `Unexpected subject: ${email.subject}`);
  assert.ok(email.subject.includes("1 offer"), `Unexpected subject: ${email.subject}`);
  assert.ok(email.subject.includes("1 bid"), `Unexpected subject: ${email.subject}`);
  assert.ok(email.subject.includes("1 listing"), `Unexpected subject: ${email.subject}`);
  assert.ok(email.html.indexOf("Digital Anomaly") < email.html.indexOf("Colorform Study"), "Sales should sort before listings");
  assert.ok(email.html.includes("https://bardionson.art/images/nfts/test.png"), "Relative image URL should be made absolute");
  assert.ok(email.text.includes("Colorform Study"), "Plain text should include event titles");
  console.log(`Email rendering verified: "${email.subject}"`);

  // 3. Verify auth password & cookie signing round-trip
  process.env.MONITOR_ADMIN_PASSWORD = "test-strong-password-123";
  assert.equal(verifyAdminPassword("test-strong-password-123"), true);
  assert.equal(verifyAdminPassword("wrong-password"), false);

  const cookie = createSessionCookieValue(1_700_000_000_000);
  assert.equal(verifySessionCookieValue(cookie, 1_700_000_001_000), true);
  assert.equal(verifySessionCookieValue(cookie + "0", 1_700_000_001_000), false);
  const tampered = cookie.slice(0, -1) + (cookie.endsWith("a") ? "b" : "a");
  assert.equal(verifySessionCookieValue(tampered, 1_700_000_001_000), false);
  assert.equal(verifySessionCookieValue(cookie, 1_900_000_000_000), false);
  console.log("Auth cookie signing/tamper/expiry verified.");

  console.log("ALL MONITOR CHECKS PASSED");
}

main();
