import { Article } from "@/registry/namu/ui/article";
import { Figure } from "@/registry/namu/ui/figure";
import { PullQuote } from "@/registry/namu/ui/pull-quote";
import { ReaderControls } from "@/registry/namu/ui/reader-controls";

export default function ArticlePage() {
  return (
    <div className="-mx-4 md:-mx-6">
      <div className="mb-2 flex flex-col gap-3 px-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-t7 text-muted-foreground">
          측정된 한국어 읽기 레지스터 — 18px/1.8 · 620px 측폭 · keep-all. 우측
          상단에서 브랜드(잉크=세리프 디스플레이)와 다크 모드를 바꿔보세요.
        </p>
        <ReaderControls />
      </div>

      <Article
        title="글을 위한 화면은 버튼을 위한 화면과 다르다"
        description="퍼널의 언어로는 문장을 담을 수 없다 — 디자인 시스템에 읽기 레지스터를 더한 이유."
        byline={<span className="font-medium text-secondary-foreground">나무</span>}
        date="2026년 7월 18일"
        className="rounded-lg bg-card py-8 shadow-s md:py-12"
      >
        <p>
          모바일 금융 앱의 화면은 하나의 결정을 위해 존재합니다. 큰 숫자,
          짧은 문장, 그리고 화면 아래의 파란 버튼. 그 문법은 송금에는
          완벽하지만, 삼천 자짜리 글 앞에서는 무력합니다. 읽는 화면은
          누르는 화면과 다른 리듬을 요구합니다.
        </p>
        <p>
          한글의 줄은 라틴 알파벳과 다르게 계산되어야 합니다. 영문
          타이포그래피의 <code>65ch</code> 규칙을 그대로 가져오면 한 줄에
          예순 자가 넘는 글이 만들어지는데, 한글의 편안한 호흡은 한 줄에
          스물다섯에서 서른다섯 자 — 어절로는 여덟에서 열 개 — 입니다.
          그래서 이 시스템의 읽기 측폭은 <strong>620픽셀</strong>입니다.
        </p>

        <PullQuote cite="— 읽기 레지스터의 첫 번째 원칙">
          줄바꿈은 어절 단위로, 행간은 넉넉하게, 문단은 들여쓰기 대신
          띄어쓰기로.
        </PullQuote>

        <h2>측정에서 시작한 값들</h2>
        <p>
          본문 18픽셀에 행간 1.8은 취향이 아니라 측정값입니다. 롱블랙은
          1.9, 네이버 스마트에디터는 1.8, 브런치는 2.0을 씁니다. 반대로
          뉴스 본문의 밀집 레지스터는 1.56에 자간 −0.3픽셀로 조입니다.
          같은 한글이라도 <em>읽는 시간의 길이</em>가 값을 결정합니다.
        </p>
        <ul>
          <li>본문: 18px / 행간 1.8 — 긴 호흡의 기본값</li>
          <li>리드: 20px / 1.7 — 제목 아래 한 문단</li>
          <li>캡션: 14px / 1.6 — 사진 아래, 항상 중앙 정렬</li>
        </ul>

        <Figure
          caption="측폭 620px — 18px 기준 한 줄 약 34자. 사진은 측폭 밖으로 나갈 수 있다."
          outset
        >
          <div
            aria-label="예시 이미지 자리"
            className="flex h-56 items-center justify-center rounded-md bg-secondary text-t6 text-muted-foreground"
          >
            사진 자리 (outset)
          </div>
        </Figure>

        <h2>인용의 세 가지 목소리</h2>
        <p>
          한국어 편집 디자인은 이탤릭 대신 구조로 강조합니다. 인용은 세
          가지 레지스터로 충분합니다 — 화면 중앙의 디스플레이형, 본문에
          붙는 왼줄형, 그리고 조용한 상자형.
        </p>

        <PullQuote variant="rule">
          왼줄형 인용은 흐름을 끊지 않으면서 문장에 무게를 더합니다.
        </PullQuote>

        <PullQuote variant="boxed">
          상자형은 정의나 요약처럼, 본문과 한 걸음 떨어진 목소리에
          어울립니다.
        </PullQuote>

        <h3>각주와 링크</h3>
        <p>
          링크는 밑줄로 표시됩니다<sup><a href="#fn1" id="ref1">1</a></sup>.
          잉크 브랜드에서는 링크가 파랑 대신 먹색이 되고, 제목은 마루
          부리 세리프로 바뀝니다 — 기능은 그대로, 목소리만 바뀝니다.
          영어 단어와 아주 긴 URL(https://github.com/Aningaaq/namu-ui)도
          keep-all 아래에서 안전하게 줄바꿈됩니다.
        </p>

        <hr className="ornament" />

        <p className="text-[length:var(--reading-footnote)] leading-[var(--reading-footnote-lh)] text-prose-muted">
          <span id="fn1">1. 밑줄 오프셋 2px — 한글 받침을 가리지 않는
          위치입니다. <a href="#ref1">↩</a></span>
        </p>
      </Article>

      <div className="mx-auto mt-4 max-w-[calc(var(--measure-reading)+48px)] px-6">
        <p className="text-t7 text-muted-foreground">
          위 본문 전체가 <code className="text-t7">.prose</code> 하나로
          스타일됩니다 — Tailwind 없이도 namu-core.css의 동일한 레지스터를
          쓸 수 있습니다 (<a className="text-link underline underline-offset-2" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/core-demo.html`}>코어 데모</a>).
        </p>
      </div>
    </div>
  );
}
