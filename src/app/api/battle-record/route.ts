import { NextRequest, NextResponse } from "next/server";
import { getUnifiedBattleRecord } from "@/lib/battle-record";

export async function GET(request: NextRequest) {
  const refresh = request.nextUrl.searchParams.get("refresh") === "1";
  const data = await getUnifiedBattleRecord(refresh);
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": refresh
        ? "no-store"
        : "public, s-maxage=3600, stale-while-revalidate=7200",
    },
  });
}
