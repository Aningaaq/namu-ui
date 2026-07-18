import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { ListRow } from "@/registry/namu/ui/list-row";
import { MarketDelta } from "@/registry/namu/ui/market-delta";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/namu/ui/tabs";

export default function TabsPage() {
  return (
    <>
      <DemoPageHeader
        title="Tabs"
        description="underline(섹션 전환) / segmented(필터) 두 변형. 활성 표시는 2px 바 또는 popover 필 — 색만으로 구분하지 않습니다."
      />

      <Demo
        title="Underline"
        description="리스트 하단 헤어라인 + 활성 탭 2px 바(currentColor). 페이지 섹션 전환용."
        className="flex flex-col"
      >
        <Tabs defaultValue="holdings">
          <TabsList>
            <TabsTrigger value="holdings">보유종목</TabsTrigger>
            <TabsTrigger value="watch">관심종목</TabsTrigger>
            <TabsTrigger value="orders">주문내역</TabsTrigger>
          </TabsList>
          <TabsContent value="holdings" className="-mx-6">
            <ListRow
              static
              title="삼성전자"
              description="12주"
              value="₩1,024,800"
              valueCaption={<MarketDelta value={1.42} size="sm" />}
            />
            <ListRow
              static
              title="SK하이닉스"
              description="4주"
              value="₩1,138,000"
              valueCaption={<MarketDelta value={-2.87} size="sm" />}
            />
            <ListRow
              static
              title="TIGER 미국S&P500"
              description="61주"
              value="₩1,301,740"
              valueCaption={<MarketDelta value={0.36} size="sm" />}
            />
          </TabsContent>
          <TabsContent value="watch" className="-mx-6">
            <ListRow
              static
              title="NAVER"
              value="₩241,500"
              valueCaption={<MarketDelta value={3.11} size="sm" />}
            />
            <ListRow
              static
              title="카카오뱅크"
              value="₩28,350"
              valueCaption={<MarketDelta value={0} size="sm" />}
            />
          </TabsContent>
          <TabsContent value="orders" className="-mx-6">
            <ListRow
              static
              title="삼성전자 매수"
              description="7월 17일 · 체결"
              value="2주 · ₩170,800"
            />
            <ListRow
              static
              title="SK하이닉스 매수"
              description="7월 15일 · 체결"
              value="1주 · ₩284,500"
            />
          </TabsContent>
        </Tabs>
      </Demo>

      <Demo
        title="Segmented"
        description="secondary 트랙 위 popover 필. 기간·범위 필터용 — 활성 필은 shadow-s(다크에선 표면 밝기로만 구분)."
        className="flex flex-col"
      >
        <Tabs defaultValue="1w">
          <TabsList variant="segmented">
            <TabsTrigger value="1w">1주일</TabsTrigger>
            <TabsTrigger value="1m">1개월</TabsTrigger>
            <TabsTrigger value="1y">1년</TabsTrigger>
          </TabsList>
          <TabsContent value="1w">
            <div className="flex items-baseline gap-2">
              <span className="text-t4 font-bold tabular-nums">+₩184,200</span>
              <MarketDelta value={1.27} />
            </div>
            <p className="mt-1 text-t7 text-muted-foreground">
              최근 1주일 평가손익
            </p>
          </TabsContent>
          <TabsContent value="1m">
            <div className="flex items-baseline gap-2">
              <span className="text-t4 font-bold tabular-nums">−₩412,900</span>
              <MarketDelta value={-2.74} />
            </div>
            <p className="mt-1 text-t7 text-muted-foreground">
              최근 1개월 평가손익
            </p>
          </TabsContent>
          <TabsContent value="1y">
            <div className="flex items-baseline gap-2">
              <span className="text-t4 font-bold tabular-nums">
                +₩2,058,400
              </span>
              <MarketDelta value={14.63} />
            </div>
            <p className="mt-1 text-t7 text-muted-foreground">
              최근 1년 평가손익
            </p>
          </TabsContent>
        </Tabs>
      </Demo>

      <Demo
        title="비활성 탭"
        description="disabled 트리거는 opacity 40 + 포인터 차단."
        className="flex flex-col"
      >
        <Tabs defaultValue="krw">
          <TabsList variant="segmented">
            <TabsTrigger value="krw">원화</TabsTrigger>
            <TabsTrigger value="usd">달러</TabsTrigger>
            <TabsTrigger value="gold" disabled>
              금 (준비중)
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </Demo>
    </>
  );
}
