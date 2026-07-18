import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import {
  palette,
  typeScale,
  radius,
  easing,
  springs,
} from "@/registry/namu/tokens";

const SEMANTIC_SWATCHES = [
  "background",
  "background-wash",
  "card",
  "popover",
  "border",
  "primary",
  "primary-weak",
  "secondary",
  "muted",
  "accent",
  "destructive",
  "success",
  "warning",
  "market-up",
  "market-down",
] as const;

export default function FoundationsPage() {
  return (
    <>
      <DemoPageHeader
        title="namu-ui"
        description="한국어 우선 디자인 시스템 — 실측 토큰, 보더리스 서피스, Pretendard. 이 페이지의 모든 값은 registry/namu/tokens.ts에서 직접 렌더링됩니다."
      />

      <Demo
        title="시맨틱 컬러"
        description="컴포넌트가 소비하는 유일한 계층. 라이트/다크 전환은 우측 상단 토글로 확인하세요."
        className="grid grid-cols-3 gap-3 sm:grid-cols-5"
      >
        {SEMANTIC_SWATCHES.map((name) => (
          <div key={name} className="flex flex-col gap-1.5">
            <div
              className="h-14 rounded-md shadow-[inset_0_0_0_1px_var(--border)]"
              style={{ background: `var(--${name})` }}
            />
            <span className="text-[11px] leading-tight text-muted-foreground">
              --{name}
            </span>
          </div>
        ))}
      </Demo>

      <Demo
        title="프리미티브 램프 · grey / blue"
        description="다크 램프는 계산이 아니라 실측 페어 — grey는 반전하고 blue는 재곡선."
        className="flex flex-col gap-4"
      >
        {(["grey", "blue"] as const).map((hue) => (
          <div key={hue} className="flex flex-col gap-1.5">
            <span className="text-t7 font-medium text-muted-foreground">{hue}</span>
            <div className="grid grid-cols-10 overflow-hidden rounded-md">
              {Object.entries(palette[hue]).map(([step, v]) => (
                <div key={step} className="flex flex-col">
                  <div className="h-9" style={{ background: v.light }} />
                  <div className="h-9" style={{ background: v.dark }} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </Demo>

      <Demo
        title="타이포그래피 스케일"
        description="tds-typography 실측 스케일 t1–t7 · Pretendard Variable · 본문 행간 1.5"
        className="flex flex-col items-stretch gap-2"
      >
        {Object.entries(typeScale).map(([name, v]) => (
          <div key={name} className="flex items-baseline gap-4">
            <span className="w-16 shrink-0 text-t7 text-muted-foreground tabular-nums">
              {name} · {v.size}px
            </span>
            <span className={`text-${name} truncate font-semibold`}>
              금융의 모든 순간을 새롭게
            </span>
          </div>
        ))}
      </Demo>

      <Demo
        title="라운드 & 그림자"
        description="반경은 이산 스텝(4–24px). 그림자는 라이트 모드 플로팅 레이어 전용 — 다크에서는 서피스 래더가 고도를 표현합니다."
        className="flex flex-wrap items-end gap-3"
      >
        {Object.entries(radius)
          .slice(0, 6)
          .map(([name, v]) => (
            <div key={name} className="flex flex-col items-center gap-1.5">
              <div
                className="size-16 bg-popover shadow-m"
                style={{ borderRadius: v }}
              />
              <span className="text-[11px] text-muted-foreground">
                {name} {v}
              </span>
            </div>
          ))}
      </Demo>

      <Demo
        title="모션"
        description="베지어와 스프링 프리셋 — @toss/tds-easings 실측값. transition: all 금지, 타깃당 모션 하나."
        className="flex flex-col items-stretch gap-2"
      >
        {Object.entries(easing).map(([name, v]) => (
          <div key={name} className="flex items-center gap-4">
            <span className="w-20 shrink-0 text-t7 text-muted-foreground">
              ease-{name}
            </span>
            <code className="text-t7 text-secondary-foreground">{v}</code>
          </div>
        ))}
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          {Object.entries(springs).map(([name, s]) => (
            <span key={name} className="text-t7 text-muted-foreground tabular-nums">
              {name} {s.stiffness}/{s.damping}
            </span>
          ))}
        </div>
      </Demo>
    </>
  );
}
