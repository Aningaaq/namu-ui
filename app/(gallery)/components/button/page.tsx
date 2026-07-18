import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { Button } from "@/registry/namu/ui/button";

export default function ButtonPage() {
  return (
    <>
      <DemoPageHeader
        title="Button"
        description="fill/weak × primary/danger/neutral/inverse 매트릭스. 프레스는 100ms 배경 전환 — 변형(transform) 없음."
      />

      <Demo title="Fill" description="기본 CTA. xlarge(56px)가 화면 대표 액션 크기.">
        <Button size="xl">동의하고 계속하기</Button>
        <Button tone="danger">삭제</Button>
        <Button tone="neutral">닫기</Button>
        <Button tone="inverse">다음</Button>
      </Demo>

      <Demo title="Weak" description="50-톤 배경 + 톤 텍스트. 보조 액션.">
        <Button variant="weak">본인인증</Button>
        <Button variant="weak" tone="danger">
          해지하기
        </Button>
        <Button variant="weak" tone="neutral">
          나중에
        </Button>
      </Demo>

      <Demo title="Ghost / Link">
        <Button variant="ghost">더보기</Button>
        <Button variant="ghost" tone="neutral">
          건너뛰기
        </Button>
        <Button variant="link">약관 전문 보기</Button>
      </Demo>

      <Demo title="크기" description="32 / 38 / 48 / 56 — 반경 8 / 10 / 14 / 16이 함께 움직입니다.">
        <Button size="sm">sm 32</Button>
        <Button size="md">md 38</Button>
        <Button size="lg">lg 48</Button>
        <Button size="xl">xl 56</Button>
      </Demo>

      <Demo title="상태">
        <Button disabled>비활성 (전용 컬러)</Button>
        <Button variant="weak" disabled>
          비활성 weak
        </Button>
      </Demo>

      <Demo title="Block CTA" description="display=block — Toss 화면 하단 CTA 패턴." className="flex flex-col items-stretch gap-3">
        <Button size="xl" display="block">
          ₩50,000 보내기
        </Button>
        <div className="flex gap-2">
          <Button size="xl" variant="weak" tone="neutral" display="block">
            취소
          </Button>
          <Button size="xl" display="block">
            확인
          </Button>
        </div>
      </Demo>
    </>
  );
}
