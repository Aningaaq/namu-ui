import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { Amount } from "@/registry/namu/ui/amount";
import { MarketDelta } from "@/registry/namu/ui/market-delta";

export default function AmountPage() {
  return (
    <>
      <DemoPageHeader
        title="Amount"
        description="히어로 금액 표시. 값은 상류에서 계산 — 이 컴포넌트는 표시만. 음수도 foreground 색 유지, 방향 표현은 MarketDelta 담당."
      />

      <Demo
        title="히어로"
        description="캡션 + xl 금액 + MarketDelta 칩 — 자산 헤더 구성."
        className="flex flex-col items-start gap-1"
      >
        <span className="text-t6 text-muted-foreground">총 자산</span>
        <Amount value={458_231_450} size="xl" />
        <MarketDelta value={2.34} variant="chip" className="mt-1" />
      </Demo>

      <Demo
        title="크기"
        description="sm(t5) / md(t3) / lg(t2) / xl(t1) — 단독 히어로는 proportional 숫자."
        className="flex flex-col items-start gap-3"
      >
        <Amount value={12_345_678} size="sm" />
        <Amount value={12_345_678} size="md" />
        <Amount value={12_345_678} size="lg" />
        <Amount value={12_345_678} size="xl" />
      </Demo>

      <Demo title="스타일" description="symbol / suffix / none.">
        <Amount value={12_345_678} size="sm" />
        <Amount value={12_345_678} size="sm" style="suffix" />
        <Amount value={12_345_678} size="sm" style="none" />
      </Demo>

      <Demo title="Compact" description="만/억/조 그룹핑 — 대시보드 헤드라인용.">
        <Amount value={12_340_000} size="sm" compact />
        <Amount value={458_200_000} size="sm" compact />
        <Amount value={1_250_000_000_000} size="sm" compact />
      </Demo>

      <Demo
        title="부호"
        description="signed — 델타가 아닌 금액이므로 색은 그대로 foreground."
      >
        <Amount value={1_200_000} size="sm" style="suffix" signed />
        <Amount value={-350_000} size="sm" style="suffix" />
      </Demo>

      <Demo
        title="Live 정렬"
        description="live — tabular-nums로 자릿수가 세로로 정렬됩니다."
        className="flex flex-col items-end gap-1"
      >
        <Amount value={89_120_450} size="sm" live />
        <Amount value={1_240_000} size="sm" live />
        <Amount value={34_000_000} size="sm" live />
      </Demo>
    </>
  );
}
