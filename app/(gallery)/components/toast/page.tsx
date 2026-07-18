"use client";

import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { Button } from "@/registry/namu/ui/button";
import {
  Toaster,
  ToastProvider,
  useToastManager,
} from "@/registry/namu/ui/toast";

function ToastDemos() {
  const toastManager = useToastManager();

  return (
    <>
      <Demo
        title="기본"
        description="한 줄 상태 메시지. 하단 중앙에서 떠올라 자동으로 사라집니다 — 아래로 스와이프해 닫을 수 있어요."
      >
        <Button
          variant="weak"
          tone="neutral"
          onClick={() => toastManager.add({ description: "복사되었어요" })}
        >
          계좌번호 복사
        </Button>
        <Button
          variant="weak"
          tone="neutral"
          onClick={() => toastManager.add({ description: "링크를 보냈어요" })}
        >
          링크 공유
        </Button>
      </Demo>

      <Demo
        title="제목 + 설명"
        description="두 줄이 필요한 결과 알림. 제목은 semibold, 본문은 medium."
      >
        <Button
          variant="weak"
          onClick={() =>
            toastManager.add({
              title: "송금 완료",
              description: "김나무님에게 ₩50,000을 보냈어요",
            })
          }
        >
          ₩50,000 보내기
        </Button>
      </Demo>

      <Demo
        title="오류"
        description="토스트는 단일 글래스 표면 하나 — 오류는 색이 아니라 ⚠ 프리픽스 텍스트로 구분합니다."
      >
        <Button
          variant="weak"
          tone="danger"
          onClick={() =>
            toastManager.add({
              description: "⚠ 송금에 실패했어요. 잠시 후 다시 시도해주세요",
            })
          }
        >
          송금 실패 재현
        </Button>
      </Demo>
    </>
  );
}

export default function ToastPage() {
  return (
    <ToastProvider>
      <DemoPageHeader
        title="Toast"
        description="하단 중앙 글래스 캡슐 — rgba(25,31,40,0.54) + 10px 블러, 200ms ease-expo로 떠오릅니다."
      />
      <ToastDemos />
      <Toaster />
    </ToastProvider>
  );
}
