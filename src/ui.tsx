import {
  Activity, ArrowDownRight, ArrowLeft, ArrowRight, BookOpen, Bot, Box, BrainCircuit, Calculator,
  ChartNoAxesCombined, ChevronDown, ChevronLeft, ChevronRight, CircleCheck, Cpu, Grid2X2, Layers3,
  LayoutGrid, Network, PencilRuler, Search, Sigma, Triangle, Waves,
} from 'lucide-react';
import { useId } from 'react';

const icons = {
  activity: Activity, book: BookOpen, bot: Bot, box: Box, brain: BrainCircuit, calculator: Calculator, chart: ChartNoAxesCombined,
  cpu: Cpu, grid: Grid2X2, layers: Layers3, layout: LayoutGrid, network: Network, ruler: PencilRuler, search: Search,
  sigma: Sigma, triangle: Triangle, waves: Waves, right: ArrowRight, left: ArrowLeft, downRight: ArrowDownRight,
  chevron: ChevronRight, chevronDown: ChevronDown, chevronLeft: ChevronLeft, complete: CircleCheck,
};
export function Icon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  const Component = icons[name as keyof typeof icons] ?? BookOpen;
  return <Component size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
}
export function IconTile({ icon, color }: { icon: string; color: string }) {
  return <span className={'icon-tile icon-' + color}><Icon name={icon} size={22} /></span>;
}

const sample = Array.from({ length: 43 }, (_, i) => -2.8 + i * 5.6 / 42);
const sections = Array.from({ length: 19 }, (_, i) => -2.8 + i * 5.6 / 18);
const z = (x: number, y: number) => 1.55 * Math.exp(-(x ** 2 + y ** 2) / 3.1) * (Math.cos(x * 1.2) + Math.sin(y * 1.25)) - 0.12 * x;
const projection = (x: number, y: number, height: number) => [306 + 39 * x - 35 * y, 187 + 13 * x + 14 * y - 49 * height];
function plotPath(coords: number[][]) {
  return coords.map((point, i) => (i ? 'L' : 'M') + point.map((n) => n.toFixed(1)).join(',')).join(' ');
}
export function HeroPlot() {
  const color = useId();
  return <svg className="hero-plot" viewBox="0 0 575 315" role="img" aria-label="Superficie matematica su un reticolo tridimensionale con assi x, y e z">
    <defs>
      <linearGradient id={color} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#d4f4aa" /><stop offset="0.48" stopColor="#75cbb2" /><stop offset="1" stopColor="#4c9f99" /></linearGradient>
      <radialGradient id={color + '-glow'}><stop stopColor="#3c7567" stopOpacity=".45" /><stop offset="1" stopColor="#123d38" stopOpacity="0" /></radialGradient>
    </defs>
    <ellipse cx="310" cy="165" rx="245" ry="150" fill={'url(#' + color + '-glow)'} />
    <g fill="none">
      <path d={plotPath([projection(-3.3,-3.2,-.9),projection(3.3,-3.2,-.9),projection(3.3,3.2,-.9),projection(-3.3,3.2,-.9),projection(-3.3,-3.2,-.9)])} stroke="#b1d8bc" strokeOpacity=".23"/>
      {Array.from({ length: 13 }, (_, i) => -3.3 + .55 * i).map((a) =>
        <g key={a} stroke="#b1d8bc" strokeOpacity=".12">
          <path d={plotPath([projection(a,-3.2,-.9),projection(a,3.2,-.9)])} />
          <path d={plotPath([projection(-3.3,a * .96,-.9),projection(3.3,a * .96,-.9)])} />
        </g>)}
      <path d={plotPath([projection(3.3,-3.2,-.9),projection(-3.3,-3.2,-.9),projection(-3.3,3.2,-.9)])} stroke="#b1d8bc" strokeOpacity=".52" />
      <path d={plotPath([projection(-3.3,-3.2,-.9), projection(-3.3,-3.2,2.5)])} stroke="#b1d8bc" strokeOpacity=".52" />
      {sections.map((v) => <g key={v} stroke={'url(#' + color + ')'} strokeWidth="1.16">
        <path opacity=".72" d={plotPath(sample.map((x) => projection(x,v,z(x,v))))} />
        <path opacity=".81" d={plotPath(sample.map((y) => projection(v,y,z(v,y))))} />
      </g>)}
      <path d={plotPath(sample.map((x) => projection(x,0.78,z(x,0.78))))} stroke="#e0f6b9" strokeWidth="1.8" />
      <path d={plotPath([projection(0.1,.78,-.9), projection(.1,.78,z(.1,.78))])} stroke="#9deaff" strokeWidth="1" strokeDasharray="3 4" />
    </g>
    <circle cx={projection(.1,.78,z(.1,.78))[0]} cy={projection(.1,.78,z(.1,.78))[1]} r="3.5" fill="#ebffca" />
    <g fill="#b6cced" fontSize="14" fontStyle="italic" fontFamily="STIX Two Text">
      <text x="558" y="220">x</text><text x="55" y="233">y</text><text x="278" y="24">z</text>
    </g>
  </svg>;
}
