export interface NavItem {
  slug: string;
  title: string;
  titleKo: string;
}

/** Gallery navigation — one entry per shipped component. */
export const componentNav: NavItem[] = [
  { slug: "button", title: "Button", titleKo: "버튼" },
  { slug: "badge", title: "Badge", titleKo: "배지" },
  { slug: "card", title: "Card", titleKo: "카드" },
  { slug: "list-row", title: "ListRow", titleKo: "리스트" },
  { slug: "market-delta", title: "MarketDelta", titleKo: "등락" },
];
