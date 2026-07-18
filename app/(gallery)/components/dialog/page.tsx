"use client";

import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { Button } from "@/registry/namu/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/registry/namu/ui/dialog";

export default function DialogPage() {
  return (
    <>
      <DemoPageHeader
        title="Dialog"
        description="중앙 확인 팝업. 스크림 + 24px 라운드 카드, 테두리 없음. 닫기 X 없이 하단 더블 CTA로 닫습니다 — 진입은 200ms ease-expo 페이드 + 스케일."
      />

      <Demo
        title="삭제 확인 (더블 CTA)"
        description="weak neutral 취소 + fill 확정. 파괴적 액션은 danger 톤."
      >
        <Dialog>
          <DialogTrigger
            render={
              <Button variant="weak" tone="danger">
                계좌 연결 해제
              </Button>
            }
          />
          <DialogContent>
            <DialogTitle>연결을 해제할까요?</DialogTitle>
            <DialogDescription>
              토스뱅크 통장(1002-***-4821) 연결이 해제되고, 등록된 자동이체
              2건도 함께 해지돼요. 이 작업은 되돌릴 수 없어요.
            </DialogDescription>
            <DialogFooter>
              <DialogClose
                render={
                  <Button size="xl" variant="weak" tone="neutral" display="block">
                    취소
                  </Button>
                }
              />
              <DialogClose
                render={
                  <Button size="xl" tone="danger" display="block">
                    해제하기
                  </Button>
                }
              />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Demo>

      <Demo
        title="확인 (primary 확정)"
        description="기본 컨벤션 — weak neutral 취소 + fill primary 확정."
      >
        <Dialog>
          <DialogTrigger render={<Button>₩500,000 보내기</Button>} />
          <DialogContent>
            <DialogTitle>김나무님께 보낼까요?</DialogTitle>
            <DialogDescription>
              토스뱅크 통장에서 ₩500,000을 보내요. 수수료는 없어요.
            </DialogDescription>
            <DialogFooter>
              <DialogClose
                render={
                  <Button size="xl" variant="weak" tone="neutral" display="block">
                    취소
                  </Button>
                }
              />
              <DialogClose
                render={
                  <Button size="xl" display="block">
                    보내기
                  </Button>
                }
              />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Demo>

      <Demo
        title="안내 (단일 CTA)"
        description="자식이 하나면 풀 폭으로 — col-span 자동."
      >
        <Dialog>
          <DialogTrigger
            render={
              <Button variant="weak" tone="neutral">
                송금 결과 보기
              </Button>
            }
          />
          <DialogContent>
            <DialogTitle>송금이 완료됐어요</DialogTitle>
            <DialogDescription>
              김나무님께 ₩500,000을 보냈어요. 내역은 거래 내역에서 확인할 수
              있어요.
            </DialogDescription>
            <DialogFooter>
              <DialogClose
                render={
                  <Button size="xl" display="block">
                    확인
                  </Button>
                }
              />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Demo>
    </>
  );
}
