import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { MarketDelta } from "@/registry/namu/ui/market-delta";

export default function MarketDeltaPage() {
  return (
    <>
      <DemoPageHeader
        title="MarketDelta"
        description="KR 등락 관례 하드코딩: 상승=빨강, 하락=파랑. 글리프(▲▼±)가 항상 함께 렌더링되어 색이 유일한 채널이 되지 않습니다."
      />

      <Demo title="텍스트 (기본)">
        <MarketDelta value={8.95} />
        <MarketDelta value={-8.95} />
        <MarketDelta value={0} />
      </Demo>

      <Demo title="칩">
        <MarketDelta variant="chip" value={2.34} />
        <MarketDelta variant="chip" value={-1.02} />
        <MarketDelta variant="chip" value={0} />
      </Demo>

      <Demo title="크기">
        <MarketDelta value={3.1} size="sm" />
        <MarketDelta value={3.1} size="md" />
        <MarketDelta value={3.1} size="lg" />
        <MarketDelta variant="chip" value={-3.1} size="lg" />
      </Demo>

      <Demo title="raw 포맷" description="퍼센트가 아닌 지수/원화 변동값.">
        <MarketDelta value={12450} format="raw" />
        <MarketDelta value={-311} format="raw" />
      </Demo>

      <Demo
        title="시맨틱 분리"
        description="market-up/down은 success/destructive와 독립 토큰 — 성공이 초록이어도 상승은 빨강."
      >
        <span className="text-t6 text-success">입금 완료 (success)</span>
        <MarketDelta value={1.5} size="md" />
      </Demo>
    </>
  );
}
