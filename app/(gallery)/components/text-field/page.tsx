"use client";

import * as React from "react";

import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { formatKRW, formatKRWCompact } from "@/registry/namu/lib/format-krw";
import { Button } from "@/registry/namu/ui/button";
import { Input, TextField } from "@/registry/namu/ui/text-field";

const BALANCE = 3_000_000;

function AmountComposedDemo() {
  const [raw, setRaw] = React.useState("");
  const amount = Number(raw || "0");
  const over = amount > BALANCE;

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <TextField
        label="보내는 금액"
        required
        inputMode="numeric"
        autoComplete="off"
        placeholder="얼마를 보낼까요?"
        value={amount > 0 ? formatKRW(amount, { style: "none" }) : ""}
        onChange={(e) =>
          setRaw(e.target.value.replace(/[^0-9]/g, "").slice(0, 12))
        }
        inputClassName="tabular-nums"
        error={over ? "잔액이 부족해요" : undefined}
        helper={
          amount > 0
            ? `${formatKRWCompact(amount)} · 출금 가능 ${formatKRW(BALANCE)}`
            : `출금 가능 ${formatKRW(BALANCE)}`
        }
      />
      <Button size="xl" display="block" disabled={amount === 0 || over}>
        {amount > 0 && !over ? `${formatKRW(amount)} 보내기` : "보내기"}
      </Button>
    </div>
  );
}

export default function TextFieldPage() {
  return (
    <>
      <DemoPageHeader
        title="Text Field"
        description="FILLED 입력 — 회색 칩 배경, 테두리 없음. 파란 소프트 링이 유일한 포커스 표시이며, 에러는 배경·링을 destructive 톤으로 바꿉니다."
      />

      <Demo
        title="기본"
        description="라벨 위 · 필드 48px · 라운드 14px."
        className="flex max-w-sm flex-col gap-4"
      >
        <TextField label="예금주명" placeholder="이름을 입력해 주세요" />
      </Demo>

      <Demo
        title="헬퍼 텍스트"
        description="보조 설명은 t7 muted로 필드 아래."
        className="flex max-w-sm flex-col gap-4"
      >
        <TextField
          label="계좌번호"
          inputMode="numeric"
          placeholder="'-' 없이 숫자만 입력"
          helper="토스뱅크 계좌만 등록할 수 있어요"
        />
      </Demo>

      <Demo
        title="에러"
        description="error 문자열이 aria-invalid를 걸고 헬퍼 자리를 대체합니다."
        className="flex max-w-sm flex-col gap-4"
      >
        <TextField
          label="보내는 금액"
          defaultValue="12,500,000"
          inputClassName="tabular-nums"
          error="잔액이 부족해요"
        />
      </Demo>

      <Demo
        title="필수 표시"
        description="required가 라벨에 * 마커를 붙이고 input에도 전달됩니다."
        className="flex max-w-sm flex-col gap-4"
      >
        <TextField
          label="휴대폰 번호"
          required
          inputMode="tel"
          placeholder="010-0000-0000"
          helper="본인 명의 번호만 사용할 수 있어요"
        />
      </Demo>

      <Demo title="비활성" className="flex max-w-sm flex-col gap-4">
        <TextField
          label="출금 계좌"
          defaultValue="토스뱅크 통장 (1002-***-****)"
          disabled
        />
      </Demo>

      <Demo
        title="Bare Input"
        description="라벨 없이 쓰는 소형 조합용 — 검색·인라인 폼."
        className="flex max-w-sm flex-col gap-4"
      >
        <Input placeholder="종목명 또는 티커 검색" />
      </Demo>

      <Demo
        title="송금 조합 예시"
        description="₩ 금액 입력 + 잔액 검증 + 하단 CTA — 값은 입력 즉시 콤마 포맷."
        className="flex flex-col items-stretch"
      >
        <AmountComposedDemo />
      </Demo>
    </>
  );
}
