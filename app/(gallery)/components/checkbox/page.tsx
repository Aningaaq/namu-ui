"use client";

import * as React from "react";

import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { Checkbox } from "@/registry/namu/ui/checkbox";

const TERMS = [
  { id: "tos", label: "[필수] 서비스 이용약관 동의" },
  { id: "privacy", label: "[필수] 개인정보 수집·이용 동의" },
  { id: "credit", label: "[필수] 신용정보 조회 동의" },
  { id: "marketing", label: "[선택] 혜택·마케팅 정보 수신 동의" },
] as const;

export default function CheckboxPage() {
  const [agreed, setAgreed] = React.useState<Record<string, boolean>>({
    tos: false,
    privacy: false,
    credit: false,
    marketing: false,
  });
  const allAgreed = TERMS.every((t) => agreed[t.id]);

  return (
    <>
      <DemoPageHeader
        title="Checkbox"
        description="헤어라인 박스는 inset shadow로 그립니다 — border 없음. 체크 시 200ms에 primary로 채워지고, circle 모양이 토스 약관동의 룩."
      />

      <Demo title="기본" description="20px 박스, 44px 터치 타깃.">
        <label className="flex cursor-pointer items-center gap-3 text-t5">
          <Checkbox />
          투자 위험 고지를 확인했어요
        </label>
        <label className="flex cursor-pointer items-center gap-3 text-t5">
          <Checkbox defaultChecked />
          매월 25일 자동이체
        </label>
      </Demo>

      <Demo title="비활성">
        <label className="flex items-center gap-3 text-t5 text-muted-foreground">
          <Checkbox disabled />
          해지 불가 상품
        </label>
        <label className="flex items-center gap-3 text-t5 text-muted-foreground">
          <Checkbox disabled defaultChecked />
          기본 제공 (변경 불가)
        </label>
      </Demo>

      <Demo
        title="약관 전체 동의"
        description="shape=circle 스택 — 전체 동의가 하위 항목을 일괄 토글합니다."
        className="block"
      >
        <div className="flex w-full max-w-sm flex-col">
          <label className="flex min-h-14 cursor-pointer items-center gap-3 rounded-md bg-input-filled px-4">
            <Checkbox
              shape="circle"
              checked={allAgreed}
              onCheckedChange={(checked) =>
                setAgreed(
                  Object.fromEntries(TERMS.map((t) => [t.id, checked])),
                )
              }
              aria-label="약관 전체 동의"
            />
            <span className="text-t5 font-semibold">약관 전체 동의</span>
          </label>
          <div className="mt-2 flex flex-col">
            {TERMS.map((term) => (
              <label
                key={term.id}
                className="flex min-h-11 cursor-pointer items-center gap-3 px-4"
              >
                <Checkbox
                  shape="circle"
                  checked={agreed[term.id]}
                  onCheckedChange={(checked) =>
                    setAgreed((prev) => ({ ...prev, [term.id]: checked }))
                  }
                />
                <span className="text-t6 text-secondary-foreground">
                  {term.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      </Demo>
    </>
  );
}
