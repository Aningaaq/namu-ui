import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/registry/namu/ui/select";

const accountItems = {
  tossbank: "토스뱅크 통장",
  "tossbank-save": "토스뱅크 모으기",
  "toss-sec": "토스증권 위탁계좌",
  "toss-isa": "토스증권 ISA",
  "toss-pension": "연금저축계좌",
};

const periodItems = {
  "1w": "1주일",
  "1m": "1개월",
  "3m": "3개월",
  "1y": "1년",
};

const currencyItems = {
  krw: "원화 (KRW)",
  usd: "달러 (USD)",
};

export default function SelectPage() {
  return (
    <>
      <DemoPageHeader
        title="Select"
        description="필드형 트리거(48px, bg-input-filled, 무보더) + 플로팅 팝업. 하이라이트는 bg-press, 선택은 체크 아이콘, 진입 200ms ease-expo."
      />

      <Demo
        title="계좌 선택"
        description="트리거는 채워진 인풋과 같은 모양 — 테두리 없이 배경 레벨로 구분합니다."
        className="flex flex-col gap-3"
      >
        <div className="w-full max-w-sm">
          <Select items={accountItems} defaultValue="tossbank">
            <SelectTrigger aria-label="출금 계좌 선택">
              <SelectValue placeholder="계좌를 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>토스뱅크</SelectLabel>
                <SelectItem value="tossbank">토스뱅크 통장 · ₩1,240,500</SelectItem>
                <SelectItem value="tossbank-save">토스뱅크 모으기 · ₩3,000,000</SelectItem>
              </SelectGroup>
              <SelectGroup>
                <SelectLabel>토스증권</SelectLabel>
                <SelectItem value="toss-sec">토스증권 위탁계좌 · ₩58,214,900</SelectItem>
                <SelectItem value="toss-isa">토스증권 ISA · ₩12,050,000</SelectItem>
                <SelectItem value="toss-pension" disabled>
                  연금저축계좌 · 출금 불가
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </Demo>

      <Demo
        title="기간 선택"
        description="값이 없으면 placeholder가 muted 톤으로 표시됩니다."
        className="flex flex-col gap-3"
      >
        <div className="w-full max-w-[200px]">
          <Select items={periodItems}>
            <SelectTrigger aria-label="조회 기간 선택">
              <SelectValue placeholder="기간 선택" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1w">1주일</SelectItem>
              <SelectItem value="1m">1개월</SelectItem>
              <SelectItem value="3m">3개월</SelectItem>
              <SelectItem value="1y">1년</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Demo>

      <Demo
        title="비활성"
        description="disabled 트리거는 40% 투명도 — 인터랙션과 포커스가 모두 막힙니다."
        className="flex flex-col gap-3"
      >
        <div className="w-full max-w-sm">
          <Select items={currencyItems} defaultValue="krw">
            <SelectTrigger disabled aria-label="결제 통화">
              <SelectValue placeholder="통화 선택" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="krw">원화 (KRW)</SelectItem>
              <SelectItem value="usd">달러 (USD)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Demo>
    </>
  );
}
