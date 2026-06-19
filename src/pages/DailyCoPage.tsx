import './DailyCoRoot.css';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore – DailyTestDashboard is a plain .jsx file with no type declarations
import DailyTestDashboard from './DailyTestDashboard';

/**
 * Thin wrapper that mounts the original DailyTestDashboard component
 * inside a scoped container (.dailyco-root) so it doesn't bleed
 * Tailwind/Winnify styles into it.
 */
export default function DailyCoPage() {
  return (
    <div className="dailyco-root">
      <DailyTestDashboard />
    </div>
  );
}
