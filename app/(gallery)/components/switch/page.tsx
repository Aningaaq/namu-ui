import { Demo, DemoPageHeader } from "@/components/gallery/demo";
import { ListRow } from "@/registry/namu/ui/list-row";
import { Switch } from "@/registry/namu/ui/switch";

export default function SwitchPage() {
  return (
    <>
      <DemoPageHeader
        title="Switch"
        description="48×28 트랙 — 트랙은 색만, 썸은 이동만 200ms로 움직입니다. 썸은 라이트/다크 모두 흰색, 그림자 없음."
      />

      <Demo title="기본">
        <Switch aria-label="꺼짐" />
        <Switch defaultChecked aria-label="켜짐" />
        <Switch disabled aria-label="비활성" />
        <Switch disabled defaultChecked aria-label="비활성 켜짐" />
      </Demo>

      <Demo
        title="알림 설정"
        description="ListRow(static) + 오른쪽 Switch 조합 — 설정 화면의 기본 패턴."
        bleed
      >
        <ListRow
          static
          title="입출금 알림"
          description="돈이 들어오고 나갈 때 바로 알려드려요"
          value={<Switch defaultChecked aria-label="입출금 알림" />}
        />
        <ListRow
          static
          title="주가 급등락 알림"
          description="관심 종목이 하루 5% 이상 움직이면 알려드려요"
          value={<Switch defaultChecked aria-label="주가 급등락 알림" />}
        />
        <ListRow
          static
          title="혜택·이벤트 알림"
          description="포인트·쿠폰 소식을 받아보세요"
          value={<Switch aria-label="혜택·이벤트 알림" />}
        />
      </Demo>
    </>
  );
}
