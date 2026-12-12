import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

function codeToCountryName(code: string | null): string | null {
  if (!code || code.length !== 2) return null;
  const upper = code.toUpperCase();
  if (upper === "XX" || upper === "T1") return null;
  try {
    return regionNames.of(upper) || null;
  } catch {
    return null;
  }
}

export function GET(request: NextRequest) {
  const countryCode =
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    request.headers.get("x-country-code");

  const country = codeToCountryName(countryCode);

  return NextResponse.json(
    { country, countryCode: countryCode?.toUpperCase() || null },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
