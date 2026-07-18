import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { Button } from "@/registry/namu/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/namu/ui/card";
import { MarketDelta } from "@/registry/namu/ui/market-delta";

export default function CardPage() {
  return (
    <>
      <DemoPageHeader
        title="Card"
        description="보더리스 서피스. 라이트: shadow-s, 다크: 밝아지는 서피스가 곧 고도 — 워시 배경 위에 얹는 카드-온-워시 레이아웃."
      />

      <Card>
        <CardHeader>
          <CardTitle>이번 주 내 자산</CardTitle>
          <CardDescription>7월 14일 – 7월 18일</CardDescription>
        </CardHeader>
        <CardContent className="flex items-baseline gap-3">
          <span className="text-t1 font-bold tabular-nums">₩458,120,000</span>
          <MarketDelta value={2.34} size="lg" />
        </CardContent>
        <CardFooter>
          <Button variant="weak" size="md">
            자세히 보기
          </Button>
        </CardFooter>
      </Card>

      <Demo
        title="중첩 라운드"
        description="안쪽 8 < 카드 16 < 시트 24 — 모서리가 평행하게 감깁니다."
      >
        <div className="flex w-full flex-col gap-3 rounded-xl bg-background-wash p-3">
          <div className="rounded-lg bg-card p-4 shadow-s">
            <div className="rounded-sm bg-muted px-4 py-3 text-t6 text-secondary-foreground">
              중첩된 안쪽 요소 (8px)
            </div>
          </div>
        </div>
      </Demo>
    </>
  );
}
