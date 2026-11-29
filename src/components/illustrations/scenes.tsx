import { MascotFace } from "./mascot";
import { IlluFrame, palette, type IlluProps } from "./shared";

function SoftBlob({
  cx,
  cy,
  rx,
  ry,
  fill,
  opacity = 0.5,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  fill: string;
  opacity?: number;
}) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} opacity={opacity} />;
}

export function PsikoteknikMeaningIllu(props: IlluProps) {
  return (
    <IlluFrame title="Psikolog ile görüşen sürücü maskotu" {...props}>
      <SoftBlob cx={120} cy={90} rx={100} ry={70} fill={palette.mint} />
      <SoftBlob cx={360} cy={320} rx={110} ry={80} fill={palette.lavender} />
      <path
        d="M40 340c80-40 160-20 240 10s150 20 200-30"
        stroke={palette.green}
        strokeWidth="3"
        strokeDasharray="8 10"
        opacity="0.35"
      />
      <path d="M70 280h340" stroke={palette.dark} strokeWidth="10" strokeLinecap="round" opacity="0.12" />
      <MascotFace cx={150} cy={170} scale={1} smile="soft" />
      <path
        d="M108 220c14-22 78-24 96 2 6 30-16 62-48 64-36 0-60-28-48-66z"
        fill={palette.green}
      />
      <ellipse cx={310} cy={165} rx={34} ry={38} fill={palette.skin} />
      <path d="M280 148c8-24 52-26 60-2" fill={palette.hair} />
      <path d="M275 220c12-18 70-20 86 4 4 28-18 54-44 54s-50-24-42-58z" fill={palette.skyDeep} />
      <rect x={250} y={250} width={100} height={14} rx={7} fill={palette.lavender} />
    </IlluFrame>
  );
}

export function AssessmentIllu(props: IlluProps) {
  return (
    <IlluFrame title="Bilgisayar destekli değerlendirmeye katılan sürücü" {...props}>
      <SoftBlob cx={240} cy={200} rx={190} ry={150} fill={palette.sky} opacity={0.55} />
      <rect x={100} y={90} width={280} height={170} rx={28} fill={palette.dark} />
      <rect x={118} y={108} width={244} height={120} rx={16} fill="#1A3566" />
      <circle cx={180} cy={160} r={16} fill={palette.mint} />
      <circle cx={240} cy={160} r={16} fill={palette.peach} />
      <circle cx={300} cy={160} r={16} fill={palette.lavender} />
      <path d="M160 205h160" stroke={palette.green} strokeWidth="5" strokeLinecap="round" />
      <MascotFace cx={240} cy={300} scale={0.85} smile="calm" />
      <path d="M205 340c12-14 55-14 70 0" stroke={palette.green} strokeWidth="18" strokeLinecap="round" />
    </IlluFrame>
  );
}

export function BrainIllu(props: IlluProps) {
  return (
    <IlluFrame title="Bilişsel becerileri temsil eden stilize beyin" {...props}>
      <SoftBlob cx={240} cy={210} rx={170} ry={140} fill={palette.lavender} opacity={0.5} />
      <path
        d="M160 230c-28-24-24-78 18-92 12-36 64-48 92-16 28-22 76-8 78 30 34 10 40 58 8 78-4 40-52 62-88 42-22 22-64 12-108-42z"
        fill={palette.white}
        stroke={palette.dark}
        strokeWidth="4"
      />
      <path
        d="M190 200c20-30 50-40 80-28M220 240c30-10 60-8 84 10M250 180c8 30 6 60-10 84"
        stroke={palette.green}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx={210} cy={190} r={8} fill={palette.peach} />
      <circle cx={280} cy={210} r={8} fill={palette.mint} />
      <circle cx={250} cy={260} r={8} fill={palette.skyDeep} />
    </IlluFrame>
  );
}

export function AttentionIllu(props: IlluProps) {
  return (
    <IlluFrame title="Dikkat ve odak illüstrasyonu" {...props}>
      <SoftBlob cx={240} cy={200} rx={160} ry={130} fill={palette.mint} opacity={0.4} />
      <circle cx={240} cy={200} r={88} fill={palette.white} stroke={palette.dark} strokeWidth="4" />
      <circle cx={240} cy={200} r={54} fill={palette.sage} />
      <circle cx={240} cy={200} r={22} fill={palette.green} />
      <path
        d="M240 90v30M240 280v30M130 200h30M320 200h30"
        stroke={palette.skyDeep}
        strokeWidth="8"
        strokeLinecap="round"
      />
    </IlluFrame>
  );
}

export function ConcentrationIllu(props: IlluProps) {
  return (
    <IlluFrame title="Konsantrasyon illüstrasyonu" {...props}>
      <SoftBlob cx={240} cy={210} rx={150} ry={120} fill={palette.peach} opacity={0.4} />
      <MascotFace cx={240} cy={175} scale={0.95} smile="calm" />
      <path d="M198 230c14-16 68-18 84 2 4 24-16 46-40 46s-52-20-44-48z" fill={palette.green} />
      <path
        d="M150 120c30-36 150-36 180 0"
        stroke={palette.lavender}
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.8"
      />
    </IlluFrame>
  );
}

export function ReflexIllu(props: IlluProps) {
  return (
    <IlluFrame title="Tepki hızı illüstrasyonu" {...props}>
      <SoftBlob cx={250} cy={200} rx={160} ry={130} fill={palette.lavender} opacity={0.45} />
      <path d="M120 250c40-80 120-120 200-90" stroke={palette.green} strokeWidth="8" strokeLinecap="round" />
      <path d="M280 140l40-40M300 170l50-10M310 200l45 25" stroke={palette.peach} strokeWidth="8" strokeLinecap="round" />
      <circle cx={180} cy={240} r={48} fill={palette.white} stroke={palette.dark} strokeWidth="4" />
      <path d="M160 240h40M180 220v40" stroke={palette.dark} strokeWidth="5" strokeLinecap="round" />
    </IlluFrame>
  );
}

export function PerceptionIllu(props: IlluProps) {
  return (
    <IlluFrame title="Görsel algı illüstrasyonu" {...props}>
      <SoftBlob cx={240} cy={200} rx={160} ry={120} fill={palette.sage} />
      <ellipse cx={240} cy={200} rx={110} ry={70} fill={palette.white} stroke={palette.dark} strokeWidth="4" />
      <circle cx={240} cy={200} r={34} fill={palette.mint} />
      <circle cx={240} cy={200} r={14} fill={palette.dark} />
      <path d="M140 140l40 30M340 140l-40 30M150 270l40-24M330 270l-40-24" stroke={palette.skyDeep} strokeWidth="6" strokeLinecap="round" />
    </IlluFrame>
  );
}

export function CoordinationIllu(props: IlluProps) {
  return (
    <IlluFrame title="El-göz koordinasyonu illüstrasyonu" {...props}>
      <SoftBlob cx={240} cy={210} rx={160} ry={130} fill={palette.peach} opacity={0.35} />
      <circle cx={180} cy={170} r={42} fill={palette.white} stroke={palette.dark} strokeWidth="3" />
      <circle cx={180} cy={170} r={12} fill={palette.green} />
      <path d="M220 190c30 40 70 60 120 70" stroke={palette.dark} strokeWidth="5" strokeLinecap="round" />
      <path d="M320 250c20 10 30 30 28 50-18 8-40 4-54-12 4-16 14-30 26-38z" fill={palette.skin} stroke={palette.dark} strokeWidth="3" />
    </IlluFrame>
  );
}

export function JudgmentIllu(props: IlluProps) {
  return (
    <IlluFrame title="Muhakeme ve karar verme illüstrasyonu" {...props}>
      <SoftBlob cx={240} cy={200} rx={160} ry={130} fill={palette.lavender} opacity={0.4} />
      <path d="M240 100l90 160H150z" fill={palette.white} stroke={palette.dark} strokeWidth="4" strokeLinejoin="round" />
      <circle cx={240} cy={210} r={10} fill={palette.green} />
      <path d="M240 160v30" stroke={palette.dark} strokeWidth="6" strokeLinecap="round" />
    </IlluFrame>
  );
}

export function TruckIllu(props: IlluProps) {
  return (
    <IlluFrame title="Kamyon sürücüsü maskotu" {...props}>
      <SoftBlob cx={250} cy={220} rx={180} ry={120} fill={palette.peach} opacity={0.4} />
      <rect x={70} y={180} width={200} height={100} rx={18} fill={palette.green} />
      <rect x={270} y={145} width={120} height={135} rx={20} fill={palette.dark} />
      <rect x={290} y={168} width={54} height={42} rx={8} fill={palette.mint} />
      <MascotFace cx={330} cy={130} scale={0.55} smile="calm" />
      <circle cx={140} cy={290} r={28} fill={palette.dark} />
      <circle cx={140} cy={290} r={12} fill={palette.white} />
      <circle cx={330} cy={290} r={28} fill={palette.dark} />
      <circle cx={330} cy={290} r={12} fill={palette.white} />
    </IlluFrame>
  );
}

export function TaxiIllu(props: IlluProps) {
  return (
    <IlluFrame title="Taksi sürücüsü illüstrasyonu" {...props}>
      <SoftBlob cx={240} cy={220} rx={170} ry={120} fill={palette.lavender} opacity={0.45} />
      <rect x={100} y={190} width={280} height={90} rx={28} fill={palette.peach} />
      <rect x={150} y={150} width={180} height={50} rx={16} fill={palette.dark} />
      <rect x={170} y={160} width={50} height={28} rx={6} fill={palette.mint} />
      <rect x={260} y={160} width={50} height={28} rx={6} fill={palette.mint} />
      <rect x={220} y={128} width={40} height={22} rx={6} fill={palette.green} />
      <MascotFace cx={240} cy={120} scale={0.5} smile="soft" />
      <circle cx={160} cy={290} r={26} fill={palette.dark} />
      <circle cx={320} cy={290} r={26} fill={palette.dark} />
    </IlluFrame>
  );
}

export function TransitIllu(props: IlluProps) {
  return (
    <IlluFrame title="Toplu taşıma sürücüsü illüstrasyonu" {...props}>
      <SoftBlob cx={240} cy={210} rx={170} ry={130} fill={palette.mint} opacity={0.4} />
      <rect x={110} y={120} width={260} height={170} rx={28} fill={palette.white} stroke={palette.dark} strokeWidth="4" />
      <rect x={130} y={145} width={70} height={50} rx={10} fill={palette.sage} />
      <rect x={215} y={145} width={70} height={50} rx={10} fill={palette.sky} />
      <rect x={300} y={145} width={50} height={50} rx={10} fill={palette.green} />
      <path d="M130 230h220" stroke={palette.lavender} strokeWidth="10" strokeLinecap="round" />
      <circle cx={170} cy={310} r={24} fill={palette.dark} />
      <circle cx={310} cy={310} r={24} fill={palette.dark} />
    </IlluFrame>
  );
}

export function CommercialIllu(props: IlluProps) {
  return (
    <IlluFrame title="Ticari araç sürücüsü maskotu" {...props}>
      <SoftBlob cx={240} cy={200} rx={180} ry={140} fill={palette.sage} />
      <MascotFace cx={190} cy={160} scale={1} smile="soft" />
      <path d="M148 220c18-20 80-24 100 2 6 34-20 70-52 72-36 0-62-30-48-74z" fill={palette.green} />
      <rect x={280} y={150} width={100} height={120} rx={20} fill={palette.dark} />
      <rect x={298} y={170} width={64} height={40} rx={8} fill={palette.mint} />
      <circle cx={310} cy={290} r={20} fill={palette.peach} />
      <circle cx={350} cy={290} r={20} fill={palette.peach} />
    </IlluFrame>
  );
}

export function ServiceVanIllu(props: IlluProps) {
  return (
    <IlluFrame title="Servis aracı illüstrasyonu" {...props}>
      <SoftBlob cx={240} cy={220} rx={170} ry={120} fill={palette.lavender} opacity={0.4} />
      <rect x={90} y={170} width={300} height={110} rx={28} fill={palette.green} />
      <rect x={300} y={140} width={90} height={90} rx={18} fill={palette.dark} />
      <rect x={318} y={155} width={54} height={36} rx={8} fill={palette.mint} />
      <circle cx={150} cy={300} r={26} fill={palette.dark} />
      <circle cx={320} cy={300} r={26} fill={palette.dark} />
      <path d="M120 210h140" stroke={palette.white} strokeWidth="8" strokeLinecap="round" opacity="0.5" />
    </IlluFrame>
  );
}

export function AppointmentIllu(props: IlluProps) {
  return (
    <IlluFrame title="Randevu oluşturan sürücü maskotu" {...props}>
      <SoftBlob cx={240} cy={210} rx={160} ry={130} fill={palette.mint} opacity={0.45} />
      <MascotFace cx={175} cy={175} scale={1} smile="open" />
      <path d="M132 230c16-20 78-22 98 4 6 32-18 66-50 68-36 0-60-30-48-72z" fill={palette.green} />
      <rect x={280} y={150} width={52} height={88} rx={12} fill={palette.dark} />
      <rect x={290} y={164} width={32} height={52} rx={6} fill={palette.mint} />
      <circle cx={306} cy={228} r={4} fill={palette.white} />
      <path d="M230 210c22-8 42-4 58 12" stroke={palette.skin} strokeWidth="12" strokeLinecap="round" />
    </IlluFrame>
  );
}

export function ArrivalIllu(props: IlluProps) {
  return (
    <IlluFrame title="Merkeze gelen sürücü maskotu" {...props}>
      <SoftBlob cx={250} cy={220} rx={170} ry={120} fill={palette.peach} opacity={0.35} />
      <rect x={120} y={140} width={180} height={150} rx={24} fill={palette.white} stroke={palette.dark} strokeWidth="3" />
      <rect x={150} y={175} width={48} height={70} rx={10} fill={palette.sage} />
      <rect x={220} y={175} width={48} height={70} rx={10} fill={palette.mint} />
      <MascotFace cx={370} cy={210} scale={0.9} smile="soft" />
      <path d="M330 265c12-16 70-16 82 4 2 24-20 44-40 44s-52-20-42-48z" fill={palette.green} />
    </IlluFrame>
  );
}

export function SafeDriveIllu(props: IlluProps) {
  return (
    <IlluFrame title="Güvenli yolculuk yapan sürücü maskotu" {...props}>
      <SoftBlob cx={240} cy={200} rx={180} ry={140} fill={palette.mint} opacity={0.45} />
      <path d="M40 300c90-70 180-80 280-30s160 20 200-40" stroke={palette.dark} strokeWidth="4" strokeDasharray="12 10" opacity="0.2" />
      <MascotFace cx={200} cy={165} scale={1} smile="calm" />
      <path d="M158 225c16-20 80-22 100 4 4 32-20 66-50 68-36 0-62-28-50-72z" fill={palette.green} />
      <circle cx={340} cy={210} r={46} fill={palette.white} stroke={palette.dark} strokeWidth="6" />
      <circle cx={340} cy={210} r={10} fill={palette.green} />
      <path d="M340 164v22M340 234v22M294 210h22M364 210h22" stroke={palette.dark} strokeWidth="6" strokeLinecap="round" />
    </IlluFrame>
  );
}

export function QuestionIllu(props: IlluProps) {
  return (
    <IlluFrame title="Bilgi veren sürücü maskotu" {...props}>
      <SoftBlob cx={240} cy={210} rx={160} ry={130} fill={palette.lavender} opacity={0.45} />
      <MascotFace cx={200} cy={175} scale={1.05} smile="open" />
      <path d="M155 235c16-22 88-24 108 4 6 34-20 70-54 72-40 0-68-32-54-76z" fill={palette.green} />
      <circle cx={340} cy={140} r={44} fill={palette.white} stroke={palette.dark} strokeWidth="3" />
      <path d="M326 130c4-14 28-16 30 2 0 14-14 16-16 26" stroke={palette.green} strokeWidth="5" strokeLinecap="round" />
      <circle cx={340} cy={170} r={4.5} fill={palette.green} />
    </IlluFrame>
  );
}

export function PhoneIllu(props: IlluProps) {
  return (
    <IlluFrame title="Telefonla randevu alan sürücü maskotu" {...props}>
      <SoftBlob cx={240} cy={210} rx={170} ry={130} fill={palette.sky} opacity={0.55} />
      <MascotFace cx={210} cy={160} scale={1.1} smile="soft" />
      <path d="M162 225c18-24 96-28 118 6 6 36-24 74-60 76-42 0-72-34-58-82z" fill={palette.green} />
      <rect x={300} y={140} width={50} height={82} rx={12} fill={palette.dark} />
      <rect x={308} y={152} width={34} height={50} rx={6} fill={palette.mint} />
      <path d="M260 175c22-12 44-8 60 10" stroke={palette.skin} strokeWidth="12" strokeLinecap="round" />
    </IlluFrame>
  );
}

export function RoadDecorIllu(props: IlluProps) {
  return (
    <IlluFrame title="Yol ve organik doğa motifleri" {...props}>
      <SoftBlob cx={240} cy={220} rx={180} ry={120} fill={palette.sage} />
      <path d="M40 260c100-80 200-90 300-20s120 40 140 10" stroke={palette.dark} strokeWidth="10" strokeLinecap="round" opacity="0.15" />
      <path d="M60 280c90-60 180-70 270-20" stroke={palette.green} strokeWidth="6" strokeLinecap="round" strokeDasharray="16 12" />
      <circle cx={360} cy={140} r={40} fill={palette.peach} />
      <path d="M360 118v30M360 158v6" stroke={palette.dark} strokeWidth="6" strokeLinecap="round" />
      <path d="M140 180c-10-30-40-40-55-20 20 4 35 20 38 42 16-4 26-12 17-22z" fill={palette.green} opacity="0.5" />
    </IlluFrame>
  );
}

export function PsychologistIllu(props: IlluProps) {
  return (
    <IlluFrame title="Nötr psikolog karakter illüstrasyonu" {...props}>
      <SoftBlob cx={240} cy={210} rx={170} ry={140} fill={palette.mint} opacity={0.45} />
      <ellipse cx={240} cy={150} rx={58} ry={62} fill={palette.skin} />
      <path d="M190 128c18-42 84-44 100-4-30 10-58 12-84 4z" fill={palette.hair} />
      <circle cx={222} cy={148} r={5} fill={palette.dark} />
      <circle cx={258} cy={148} r={5} fill={palette.dark} />
      <path d="M224 172c10 10 28 10 38 0" stroke={palette.dark} strokeWidth="3" strokeLinecap="round" />
      <path d="M170 250c24-30 116-34 145 6 10 42-28 90-74 92-52 0-90-40-71-98z" fill={palette.skyDeep} />
      <rect x={200} y={270} width={80} height={14} rx={7} fill={palette.mint} />
    </IlluFrame>
  );
}
