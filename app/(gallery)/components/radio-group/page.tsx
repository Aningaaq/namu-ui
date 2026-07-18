import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { RadioGroup, RadioGroupItem } from "@/registry/namu/ui/radio-group";

export default function RadioGroupPage() {
  return (
    <>
      <DemoPageHeader
        title="RadioGroup"
        description="선택은 box-shadow 모프 하나로 표현 — 2px 헤어라인 링이 6px primary 링으로 두꺼워지며 가운데가 점으로 남습니다."
      />

      <Demo
        title="수수료 플랜"
        description="설명이 있는 옵션 리스트 — label 전체가 터치 타깃."
        className="block"
      >
        <RadioGroup
          defaultValue="online"
          aria-label="국내주식 수수료 플랜"
          className="w-full max-w-sm"
        >
          <label className="flex min-h-11 cursor-pointer items-start gap-3">
            <RadioGroupItem value="online" className="mt-0.5" />
            <span className="flex flex-col gap-0.5">
              <span className="text-t5 font-medium">온라인 플랜</span>
              <span className="text-t7 text-muted-foreground">
                국내주식 0.015% · 해외주식 0.10%
              </span>
            </span>
          </label>
          <label className="flex min-h-11 cursor-pointer items-start gap-3">
            <RadioGroupItem value="event" className="mt-0.5" />
            <span className="flex flex-col gap-0.5">
              <span className="text-t5 font-medium">평생 우대 플랜</span>
              <span className="text-t7 text-muted-foreground">
                유관기관 수수료만 부과 (연 0.0038%)
              </span>
            </span>
          </label>
          <label className="flex min-h-11 cursor-pointer items-start gap-3">
            <RadioGroupItem value="branch" className="mt-0.5" />
            <span className="flex flex-col gap-0.5">
              <span className="text-t5 font-medium">지점 상담 플랜</span>
              <span className="text-t7 text-muted-foreground">
                국내주식 0.45% · 전담 PB 배정
              </span>
            </span>
          </label>
        </RadioGroup>
      </Demo>

      <Demo title="간단 선택" description="설명 없는 한 줄 옵션.">
        <RadioGroup
          defaultValue="krw"
          aria-label="해외주식 주문 통화"
          className="grid-flow-col gap-6"
        >
          <label className="flex cursor-pointer items-center gap-2.5 text-t5">
            <RadioGroupItem value="krw" />
            원화로 주문
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 text-t5">
            <RadioGroupItem value="usd" />
            달러로 주문
          </label>
        </RadioGroup>
      </Demo>

      <Demo title="비활성" description="개별 옵션만 disabled 가능.">
        <RadioGroup defaultValue="normal" aria-label="출금 방식" className="gap-3">
          <label className="flex cursor-pointer items-center gap-2.5 text-t5">
            <RadioGroupItem value="normal" />
            일반 출금
          </label>
          <label className="flex items-center gap-2.5 text-t5 text-muted-foreground">
            <RadioGroupItem value="instant" disabled />
            즉시 출금 (점검 중)
          </label>
        </RadioGroup>
      </Demo>
    </>
  );
}
