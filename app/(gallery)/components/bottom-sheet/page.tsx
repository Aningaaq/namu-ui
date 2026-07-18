"use client";

import { Landmark, PiggyBank } from "lucide-react";

import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import {
  BottomSheet,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetFooter,
  BottomSheetTitle,
  BottomSheetTrigger,
} from "@/registry/namu/ui/bottom-sheet";
import { Button } from "@/registry/namu/ui/button";
import { ListRow } from "@/registry/namu/ui/list-row";

export default function BottomSheetPage() {
  return (
    <>
      <DemoPageHeader
        title="Bottom Sheet"
        description="하단 고정 시트 — 20px 상단 라운드, 그래버, safe-area 패딩. 진입은 시트 높이만큼 슬라이드(300ms ease-expo), CTA는 본문에서 34px 아래."
      />

      <Demo
        title="약관 동의"
        description="필수·선택 약관 리스트 + xl block CTA. 리스트는 -mx-6로 시트 거터에 풀블리드."
      >
        <BottomSheet>
          <BottomSheetTrigger render={<Button size="xl">시작하기</Button>} />
          <BottomSheetContent>
            <BottomSheetTitle>
              서비스 이용을 위해 약관에 동의해주세요
            </BottomSheetTitle>
            <BottomSheetDescription>
              필수 약관에 동의해야 계좌를 연결할 수 있어요.
            </BottomSheetDescription>
            <div className="-mx-6 mt-3">
              <ListRow title="[필수] 서비스 이용약관" chevron />
              <ListRow title="[필수] 개인정보 수집·이용 동의" chevron />
              <ListRow title="[필수] 오픈뱅킹 출금이체 동의" chevron />
              <ListRow title="[선택] 마케팅 정보 수신 동의" chevron />
            </div>
            <BottomSheetFooter>
              <BottomSheetClose
                render={
                  <Button size="xl" display="block">
                    모두 동의하고 계속하기
                  </Button>
                }
              />
            </BottomSheetFooter>
          </BottomSheetContent>
        </BottomSheet>
      </Demo>

      <Demo
        title="선택 시트"
        description="계좌 선택처럼 리스트만 있는 시트 — CTA 없이 행 선택으로 닫습니다."
      >
        <BottomSheet>
          <BottomSheetTrigger
            render={
              <Button variant="weak" tone="neutral">
                출금 계좌 선택
              </Button>
            }
          />
          <BottomSheetContent>
            <BottomSheetTitle>어떤 계좌에서 출금할까요?</BottomSheetTitle>
            <div className="-mx-6 mt-3">
              <BottomSheetClose
                render={
                  <ListRow
                    icon={<Landmark className="text-primary" />}
                    title="토스뱅크 통장"
                    description="1002-***-4821"
                    value="₩3,240,000"
                    chevron={false}
                  />
                }
              />
              <BottomSheetClose
                render={
                  <ListRow
                    icon={<PiggyBank className="text-primary" />}
                    title="토스뱅크 모으기"
                    description="매주 ₩50,000 자동이체"
                    value="₩1,150,000"
                    chevron={false}
                  />
                }
              />
            </div>
          </BottomSheetContent>
        </BottomSheet>
      </Demo>

      <Demo title="그래버 없는 시트" description="showGrabber=false — 안내 전용.">
        <BottomSheet>
          <BottomSheetTrigger
            render={
              <Button variant="weak" tone="neutral">
                이자 안내
              </Button>
            }
          />
          <BottomSheetContent showGrabber={false}>
            <BottomSheetTitle>7월 이자가 들어왔어요</BottomSheetTitle>
            <BottomSheetDescription>
              세전 ₩12,480 · 세후 ₩10,560이 토스뱅크 통장에 입금됐어요.
            </BottomSheetDescription>
            <BottomSheetFooter>
              <BottomSheetClose
                render={
                  <Button size="xl" variant="weak" tone="neutral" display="block">
                    확인
                  </Button>
                }
              />
            </BottomSheetFooter>
          </BottomSheetContent>
        </BottomSheet>
      </Demo>
    </>
  );
}
