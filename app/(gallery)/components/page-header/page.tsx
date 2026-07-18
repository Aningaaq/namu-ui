"use client";

import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { Button } from "@/registry/namu/ui/button";
import { Card } from "@/registry/namu/ui/card";
import { ListRow } from "@/registry/namu/ui/list-row";
import { PageHeader } from "@/registry/namu/ui/page-header";

export default function PageHeaderPage() {
  return (
    <>
      <DemoPageHeader
        title="PageHeader"
        description="Toss 'Top' 패턴 — 60px 스티키 바(반투명 블러) 또는 인플로우 대형 타이틀."
      />

      <Demo
        title="Bar"
        description="뒤로가기 + 타이틀 + 우측 완료 액션. 스크롤하면 블러 아래로 콘텐츠가 비칩니다."
        bleed
      >
        <Card className="overflow-hidden shadow-none">
          <div className="relative h-72 overflow-y-auto">
            <PageHeader
              title="송금"
              back
              onBack={() => {}}
              right={
                <Button variant="ghost" size="lg" className="px-2">
                  완료
                </Button>
              }
            />
            <div className="flex flex-col pb-4">
              <ListRow static title="받는 사람" value="김나무" />
              <ListRow static title="받는 계좌" value="토스뱅크 1000-1234" />
              <ListRow static title="보낼 금액" value="₩50,000" />
              <ListRow static title="수수료" value="무료" />
              <ListRow static title="출금 계좌" value="토스뱅크 통장" />
              <ListRow static title="받는 분 통장 표시" value="김나무" />
              <ListRow static title="내 통장 표시" value="송금" />
              <ListRow static title="예약 송금" value="사용 안 함" />
            </div>
          </div>
        </Card>
      </Demo>

      <Demo
        title="Bar — 뒤로가기 없음"
        description="타이틀이 24px 거터에 정렬됩니다."
        bleed
      >
        <Card className="overflow-hidden shadow-none">
          <PageHeader
            title="전체 계좌"
            right={
              <Button variant="ghost" size="lg" className="px-2">
                편집
              </Button>
            }
          />
          <div className="flex flex-col pb-2">
            <ListRow static title="토스뱅크 통장" value="₩12,345,678" />
          </div>
        </Card>
      </Demo>

      <Demo
        title="Large"
        description="인플로우 대형 타이틀 — t3 볼드 + 설명 한 줄."
        bleed
      >
        <Card className="shadow-none">
          <div className="flex flex-col pb-2">
            <PageHeader
              size="large"
              title="내 자산"
              description="어제보다 124만원 늘었어요"
            />
            <ListRow static title="총 평가 금액" value="₩458,231,450" />
          </div>
        </Card>
      </Demo>
    </>
  );
}
