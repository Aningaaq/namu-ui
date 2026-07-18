"use client";

import * as React from "react";
import { Check } from "lucide-react";

import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { cn } from "@/registry/namu/lib/utils";
import { Button } from "@/registry/namu/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/namu/ui/popover";

function FilterRow({
  label,
  defaultChecked = false,
}: {
  label: string;
  defaultChecked?: boolean;
}) {
  const [checked, setChecked] = React.useState(defaultChecked);
  return (
    <button
      type="button"
      aria-pressed={checked}
      onClick={() => setChecked((c) => !c)}
      className="-mx-1.5 flex min-h-11 items-center justify-between gap-3 rounded-sm px-1.5 outline-none transition-colors duration-100 ease-out-tds focus-visible:ring-3 focus-visible:ring-ring/30 active:bg-press"
    >
      <span className="text-t6 font-medium">{label}</span>
      <span
        aria-hidden
        className={cn(
          "flex size-[22px] shrink-0 items-center justify-center rounded-sm transition-colors duration-100 ease-out-tds",
          checked
            ? "bg-primary text-primary-foreground"
            : "bg-input-filled text-transparent",
        )}
      >
        <Check className="size-3.5" strokeWidth={3} />
      </span>
    </button>
  );
}

export default function PopoverPage() {
  return (
    <>
      <DemoPageHeader
        title="Popover"
        description="popover 서피스 플로팅 카드 — 보더 없이 shadow-l(다크에선 밝은 서피스)로 뜹니다. 200ms ease-expo 페이드 + 스케일 + 4px 상승."
      />

      <Demo
        title="거래내역 필터"
        description="체크 항목을 고르고 적용하는 전형적인 필터 popover."
      >
        <Popover>
          <PopoverTrigger
            render={<Button variant="weak" tone="neutral" size="md" />}
          >
            필터 · 2
          </PopoverTrigger>
          <PopoverContent align="start">
            <PopoverHeader>
              <PopoverTitle>거래내역 필터</PopoverTitle>
              <PopoverDescription>
                표시할 거래 종류를 선택하세요
              </PopoverDescription>
            </PopoverHeader>
            <div className="mt-3 flex flex-col">
              <FilterRow label="입금" defaultChecked />
              <FilterRow label="출금" defaultChecked />
              <FilterRow label="카드 결제" />
              <FilterRow label="자동이체" />
            </div>
            <Button size="lg" display="block" className="mt-4">
              적용하기
            </Button>
          </PopoverContent>
        </Popover>
      </Demo>

      <Demo
        title="안내 popover"
        description="타이틀 t6 bold + 설명 t7 muted — 숫자의 근거를 여는 패턴."
      >
        <Popover>
          <PopoverTrigger
            render={<Button variant="weak" tone="neutral" size="md" />}
          >
            연 3.0% 안내
          </PopoverTrigger>
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>세전 연 3.0%</PopoverTitle>
              <PopoverDescription>
                이자소득세 15.4%를 빼면 세후 연 2.538%예요. 매월 1일 지급되며,
                ₩1,000,000 예치 시 매달 약 ₩2,115이 들어와요.
              </PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      </Demo>

      <Demo
        title="방향과 정렬"
        description="side / align 조합 — 트리거 기준 8px 띄워 뜹니다."
      >
        <Popover>
          <PopoverTrigger
            render={<Button variant="weak" tone="neutral" size="md" />}
          >
            side=top
          </PopoverTrigger>
          <PopoverContent side="top" className="w-56">
            <PopoverHeader>
              <PopoverTitle>이번 달 카드 실적</PopoverTitle>
              <PopoverDescription>
                ₩312,400 / ₩400,000 — 다음 구간까지 ₩87,600 남았어요
              </PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger
            render={<Button variant="weak" tone="neutral" size="md" />}
          >
            align=end
          </PopoverTrigger>
          <PopoverContent align="end" className="w-56">
            <PopoverHeader>
              <PopoverTitle>정렬 기준</PopoverTitle>
              <PopoverDescription>
                최신순 · 금액 큰 순 · 가나다순
              </PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      </Demo>
    </>
  );
}
