import { getUnifiedBattleRecord } from "@/lib/battle-record";
import { PortfolioClient } from "@/components/PortfolioClient";

export default async function HomePage() {
  const initialBattleRecord = await getUnifiedBattleRecord();
  return <PortfolioClient initialBattleRecord={initialBattleRecord} />;
}
