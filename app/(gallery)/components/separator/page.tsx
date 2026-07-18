import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { Card } from "@/registry/namu/ui/card";
import { ListRow } from "@/registry/namu/ui/list-row";
import { Separator } from "@/registry/namu/ui/separator";

export default function SeparatorPage() {
  return (
    <>
      <DemoPageHeader
        title="Separator"
        description="hairline(1px --border)은 한 서피스 안의 소구분, band(8px 워시)는 Toss식 섹션 사이 굵은 구분."
      />

      <Demo
        title="Hairline"
        description="같은 카드 안에서 항목을 나누는 1px 라인."
        bleed
      >
        <Card className="shadow-none">
          <div className="flex flex-col px-6 py-4">
            <div className="flex items-baseline justify-between py-3">
              <span className="text-t6 text-muted-foreground">평가 금액</span>
              <span className="text-t5 font-semibold tabular-nums">
                ₩34,120,000
              </span>
            </div>
            <Separator />
            <div className="flex items-baseline justify-between py-3">
              <span className="text-t6 text-muted-foreground">투자 원금</span>
              <span className="text-t5 font-semibold tabular-nums">
                ₩30,000,000
              </span>
            </div>
            <Separator />
            <div className="flex items-baseline justify-between py-3">
              <span className="text-t6 text-muted-foreground">평가 수익</span>
              <span className="text-t5 font-semibold tabular-nums">
                ₩4,120,000
              </span>
            </div>
          </div>
        </Card>
      </Demo>

      <Demo
        title="Band"
        description="8px --background-wash 밴드 — 페이지 섹션 사이, 풀 블리드."
        bleed
      >
        <Card className="overflow-hidden shadow-none">
          <div className="flex flex-col">
            <div className="px-6 pt-5 pb-1 text-t7 font-semibold text-muted-foreground">
              내 계좌
            </div>
            <ListRow static title="토스뱅크 통장" value="₩12,345,678" />
            <ListRow static title="해외주식 계좌" value="₩89,120,450" />
            <Separator variant="band" className="my-2" />
            <div className="px-6 pt-3 pb-1 text-t7 font-semibold text-muted-foreground">
              이번 달
            </div>
            <ListRow static title="소비" value="₩1,842,300" />
            <ListRow static title="고정 지출" value="₩940,000" />
          </div>
        </Card>
      </Demo>

      <Demo
        title="세로 hairline"
        description="orientation=vertical — 푸터 링크 사이 구분."
      >
        <div className="flex items-stretch gap-3 text-t7 text-muted-foreground">
          <span>이용약관</span>
          <Separator orientation="vertical" />
          <span>개인정보 처리방침</span>
          <Separator orientation="vertical" />
          <span>고객센터</span>
        </div>
      </Demo>
    </>
  );
}
