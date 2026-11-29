import { HeroComposition } from "./HeroComposition";
import type { IlluProps } from "./shared";
import {
  AppointmentIllu,
  ArrivalIllu,
  AssessmentIllu,
  AttentionIllu,
  BrainIllu,
  CommercialIllu,
  ConcentrationIllu,
  CoordinationIllu,
  JudgmentIllu,
  PerceptionIllu,
  PhoneIllu,
  PsychologistIllu,
  PsikoteknikMeaningIllu,
  QuestionIllu,
  ReflexIllu,
  RoadDecorIllu,
  SafeDriveIllu,
  ServiceVanIllu,
  TaxiIllu,
  TransitIllu,
  TruckIllu,
} from "./scenes";

const map = {
  hero: HeroComposition,
  meaning: PsikoteknikMeaningIllu,
  assessment: AssessmentIllu,
  brain: BrainIllu,
  attention: AttentionIllu,
  concentration: ConcentrationIllu,
  reflex: ReflexIllu,
  perception: PerceptionIllu,
  coordination: CoordinationIllu,
  judgment: JudgmentIllu,
  truck: TruckIllu,
  taxi: TaxiIllu,
  transit: TransitIllu,
  commercial: CommercialIllu,
  "service-van": ServiceVanIllu,
  appointment: AppointmentIllu,
  arrival: ArrivalIllu,
  "safe-drive": SafeDriveIllu,
  question: QuestionIllu,
  phone: PhoneIllu,
  road: RoadDecorIllu,
  psychologist: PsychologistIllu,
} as const;

export type IllustrationName = keyof typeof map;

export function Illustration({
  name,
  className,
  ...props
}: IlluProps & { name: IllustrationName }) {
  const Comp = map[name];
  return <Comp className={className} {...props} />;
}
