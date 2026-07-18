export interface NavItem {
  slug: string;
  title: string;
  titleKo: string;
}

/** Gallery navigation — one entry per shipped component. */
export const componentNav: NavItem[] = [
  { slug: "article", title: "Article", titleKo: "아티클" },
  { slug: "button", title: "Button", titleKo: "버튼" },
  { slug: "text-field", title: "TextField", titleKo: "텍스트 필드" },
  { slug: "select", title: "Select", titleKo: "셀렉트" },
  { slug: "checkbox", title: "Checkbox", titleKo: "체크박스" },
  { slug: "radio-group", title: "Radio", titleKo: "라디오" },
  { slug: "switch", title: "Switch", titleKo: "스위치" },
  { slug: "tabs", title: "Tabs", titleKo: "탭" },
  { slug: "badge", title: "Badge", titleKo: "배지" },
  { slug: "card", title: "Card", titleKo: "카드" },
  { slug: "list-row", title: "ListRow", titleKo: "리스트" },
  { slug: "market-delta", title: "MarketDelta", titleKo: "등락" },
  { slug: "amount", title: "Amount", titleKo: "금액" },
  { slug: "separator", title: "Separator", titleKo: "구분선" },
  { slug: "skeleton", title: "Skeleton", titleKo: "스켈레톤" },
  { slug: "tooltip", title: "Tooltip", titleKo: "툴팁" },
  { slug: "popover", title: "Popover", titleKo: "팝오버" },
  { slug: "dialog", title: "Dialog", titleKo: "다이얼로그" },
  { slug: "bottom-sheet", title: "BottomSheet", titleKo: "바텀 시트" },
  { slug: "toast", title: "Toast", titleKo: "토스트" },
  { slug: "page-header", title: "PageHeader", titleKo: "페이지 헤더" },
];
