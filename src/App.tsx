import Deck from './deck/Deck';
import {
  Slide01Opening,
  Slide02Automation,
  Slide03Website,
  Slide04FrontendArch,
  Slide05BackendArch,
  Slide06DatabaseApi,
  Slide07AdminCms,
  Slide08Security,
  Slide09TestingPerf,
  Slide10Achievements,
  Slide11PrakomMapping,
  Slide12GapChecklist,
  Slide13MindMap,
  Slide14LearningTargets,
  Slide15Closing,
} from './slides';

export default function App() {
  return (
    <Deck>
      <Slide01Opening />
      <Slide02Automation />
      <Slide03Website />
      <Slide04FrontendArch />
      <Slide05BackendArch />
      <Slide06DatabaseApi />
      <Slide07AdminCms />
      <Slide08Security />
      <Slide09TestingPerf />
      <Slide10Achievements />
      <Slide11PrakomMapping />
      <Slide12GapChecklist />
      <Slide13MindMap />
      <Slide14LearningTargets />
      <Slide15Closing />
    </Deck>
  );
}
