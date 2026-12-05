export const runtime = "nodejs";

/**
 * Collector-vault agent endpoint is currently disabled until real private
 * collector notes replace the former demo placeholders.
 */
export async function GET() {
  return new Response(
    JSON.stringify({
      error: "Collectors vault agent endpoint is not yet active.",
    }),
    {
      status: 410,
      headers: { "Content-Type": "application/json" },
    },
  );
}
