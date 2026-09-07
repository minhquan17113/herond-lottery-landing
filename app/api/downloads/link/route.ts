import { NextRequest } from "next/server";

/**
 * Same-origin proxy for the Herond management download-link API.
 *
 * The public CTA resolves its installer URL in the browser. Fetching the
 * management API directly from the browser is CORS-blocked on any origin other
 * than the API's own allow-list (e.g. localhost). Routing it through this
 * handler keeps the request same-origin for the client while the server does
 * the cross-origin fetch — which is not subject to CORS.
 */

const MANAGEMENT_API_BASE = "https://management-api.herond.org";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const platform = searchParams.get("platform");
  const arch = searchParams.get("arch");

  if (!platform || !arch) {
    return Response.json(
      { message: "Missing required query params: platform, arch" },
      { status: 400 }
    );
  }

  const params = new URLSearchParams({ platform, arch });
  const res = await fetch(
    `${MANAGEMENT_API_BASE}/api/public/downloads/link?${params}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    return Response.json(
      { message: "Upstream download-link request failed" },
      { status: res.status }
    );
  }

  const data = (await res.json()) as { downloadUrl?: string };
  return Response.json({ downloadUrl: data.downloadUrl ?? null });
}
