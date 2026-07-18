import { CircleHelp } from "lucide-react";

import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { Button } from "@/registry/namu/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/namu/ui/tooltip";

const hintIcon = (label: string) => (
  <Button variant="ghost" tone="neutral" size="icon-sm" aria-label={label} />
);

export default function TooltipPage() {
  return (
    <TooltipProvider>
      <DemoPageHeader
        title="Tooltip"
        description="inverse 서피스 힌트 말풍선. 150ms ease-expo 페이드 + 4px 슬라이드 등장, hover/focus 모두 열립니다."
      />

      <Demo
        title="수수료 안내"
        description="금액 라벨 옆 ? 아이콘 — 계산 근거를 짧게 설명합니다."
        className="flex flex-col items-stretch gap-1"
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-0.5">
            <span className="text-t6 text-muted-foreground">환전 수수료</span>
            <Tooltip>
              <TooltipTrigger render={hintIcon("환전 수수료 안내")}>
                <CircleHelp className="text-muted-foreground/70" />
              </TooltipTrigger>
              <TooltipContent>환율 우대 95%가 적용된 수수료예요</TooltipContent>
            </Tooltip>
          </span>
          <span className="text-t6 font-semibold tabular-nums">₩1,254</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-0.5">
            <span className="text-t6 text-muted-foreground">제세금</span>
            <Tooltip>
              <TooltipTrigger render={hintIcon("제세금 안내")}>
                <CircleHelp className="text-muted-foreground/70" />
              </TooltipTrigger>
              <TooltipContent>
                매도 시 거래세 0.18%가 별도로 부과돼요
              </TooltipContent>
            </Tooltip>
          </span>
          <span className="text-t6 font-semibold tabular-nums">₩8,120</span>
        </div>
      </Demo>

      <Demo title="표시 방향" description="side=top/bottom/left/right — 슬라이드는 항상 트리거 쪽에서 시작합니다.">
        <Tooltip>
          <TooltipTrigger
            render={<Button variant="weak" tone="neutral" size="md" />}
          >
            위
          </TooltipTrigger>
          <TooltipContent side="top">받는 분에게 바로 입금돼요</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger
            render={<Button variant="weak" tone="neutral" size="md" />}
          >
            아래
          </TooltipTrigger>
          <TooltipContent side="bottom">평일 16:50 이후엔 다음 영업일 처리</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger
            render={<Button variant="weak" tone="neutral" size="md" />}
          >
            왼쪽
          </TooltipTrigger>
          <TooltipContent side="left">1일 한도 ₩5,000,000</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger
            render={<Button variant="weak" tone="neutral" size="md" />}
          >
            오른쪽
          </TooltipTrigger>
          <TooltipContent side="right">수수료 평생 무료</TooltipContent>
        </Tooltip>
      </Demo>

      <Demo
        title="지연 열림"
        description="Provider delay=300 — 스치는 커서에는 뜨지 않습니다."
      >
        <TooltipProvider delay={300}>
          <Tooltip>
            <TooltipTrigger
              render={<Button variant="weak" tone="neutral" size="md" />}
            >
              내 신용점수
            </TooltipTrigger>
            <TooltipContent>
              KCB 기준 · 조회해도 점수에 영향 없어요
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </Demo>
    </TooltipProvider>
  );
}
