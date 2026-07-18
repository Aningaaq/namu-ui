"use client";

import { Landmark, PiggyBank, TrendingUp } from "lucide-react";

import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { Card } from "@/registry/namu/ui/card";
import { ListRow } from "@/registry/namu/ui/list-row";
import { MarketDelta } from "@/registry/namu/ui/market-delta";

export default function ListRowPage() {
  return (
    <>
      <DemoPageHeader
        title="ListRow"
        description="24px 거터, 디바이더 없음, 프레스는 12px 라운드 인셋 하이라이트 — 가장 Toss다운 컴포넌트."
      />

      <Demo
        title="계좌 리스트"
        description="아이콘 + 타이틀/설명 + 우측 값/캡션 + 셰브런. 눌러보세요."
        bleed
      >
        <Card className="shadow-none">
          <div className="flex flex-col py-2">
            <ListRow
              icon={<Landmark className="text-primary" />}
              title="토스뱅크 통장"
              description="입출금"
              value="₩12,345,678"
              onClick={() => {}}
            />
            <ListRow
              icon={<TrendingUp className="text-success" />}
              title="해외주식 계좌"
              description="증권"
              value="₩89,120,450"
              valueCaption={<MarketDelta value={1.82} size="sm" />}
              onClick={() => {}}
            />
            <ListRow
              icon={<PiggyBank className="text-warning" />}
              title="연금저축"
              description="개인연금 · 세액공제"
              value="₩34,000,000"
              valueCaption={<MarketDelta value={-0.4} size="sm" />}
              onClick={() => {}}
            />
          </div>
        </Card>
      </Demo>

      <Demo title="정적 행" description="static — 프레스/셰브런 없이 정보만." bleed>
        <Card className="shadow-none">
          <div className="flex flex-col py-2">
            <ListRow static title="예상 연 배당" value="₩1,240,000" />
            <ListRow
              static
              title="매우 긴 한국어 항목 이름이 줄바꿈될 때 keep-all이 어절 단위로 자연스럽게 감쌉니다"
              value="₩999"
            />
          </div>
        </Card>
      </Demo>
    </>
  );
}
