import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { Card } from "@/registry/namu/ui/card";
import { Skeleton } from "@/registry/namu/ui/skeleton";

function RowSkeleton() {
  return (
    <div className="flex min-h-14 items-center gap-4 px-6 py-3.5">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex grow flex-col gap-2">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-3 w-16 rounded-xs" />
      </div>
      <Skeleton className="h-4 w-24" />
    </div>
  );
}

export default function SkeletonPage() {
  return (
    <>
      <DemoPageHeader
        title="Skeleton"
        description="bg-secondary 펄스 블록. 교체될 슬롯의 반경을 className으로 맞춥니다 — 아바타는 rounded-full, 카드는 rounded-lg."
      />

      <Demo
        title="리스트 로딩"
        description="ListRow 형태의 로딩 구성 — 원형 아이콘 + 두 줄 텍스트 + 우측 값."
        bleed
      >
        <Card className="shadow-none">
          <div className="flex flex-col py-2">
            <RowSkeleton />
            <RowSkeleton />
            <RowSkeleton />
          </div>
        </Card>
      </Demo>

      <Demo
        title="히어로 로딩"
        description="총 자산 헤더 자리 — 캡션 줄 + 큰 금액 블록."
        className="flex flex-col items-start gap-2"
      >
        <Skeleton className="h-4 w-16 rounded-xs" />
        <Skeleton className="h-10 w-56" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </Demo>

      <Demo
        title="반경 매칭"
        description="rounded-full / rounded-md(기본) / rounded-lg — 슬롯과 같은 반경."
        className="flex items-center gap-4"
      >
        <Skeleton className="size-12 rounded-full" />
        <Skeleton className="h-12 w-32" />
        <Skeleton className="h-24 w-40 rounded-lg" />
      </Demo>
    </>
  );
}
