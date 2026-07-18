import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { Badge } from "@/registry/namu/ui/badge";

export default function BadgePage() {
  return (
    <>
      <DemoPageHeader
        title="Badge"
        description="필(pill) · 16% 알파 틴트 배경 + 700-톤 텍스트 — Toss 배지 레시피."
      />

      <Demo title="Weak (기본)">
        <Badge>신규</Badge>
        <Badge tone="success">입금 완료</Badge>
        <Badge tone="warning">확인 필요</Badge>
        <Badge tone="danger">연체</Badge>
        <Badge tone="neutral">종료</Badge>
      </Demo>

      <Demo title="Fill">
        <Badge variant="fill">이벤트</Badge>
        <Badge variant="fill" tone="success">
          완료
        </Badge>
        <Badge variant="fill" tone="danger">
          긴급
        </Badge>
        <Badge variant="fill" tone="neutral">
          안내
        </Badge>
      </Demo>

      <Demo title="크기">
        <Badge size="sm">sm</Badge>
        <Badge size="md">md</Badge>
        <Badge size="lg">lg 배지</Badge>
      </Demo>
    </>
  );
}
