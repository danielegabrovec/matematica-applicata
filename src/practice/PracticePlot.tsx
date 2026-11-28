import { useId } from 'react';
import type { PracticePlot as Diagram } from './types';
const colors = ['#0b6958', '#bc5533', '#3558a1', '#8a4f90', '#4a5c27'];
const dashes = ['', '7 3', '3 2', '9 2 2 2', '4 5'];
const format = (value: number) => {
  const clean = Math.abs(value) < 1e-12 ? 0 : value;
  return Number(clean.toPrecision(4)).toLocaleString('it-IT', { maximumSignificantDigits: 4 });
};
export default function PracticePlot({ plot }: { plot: Diagram }) {
  const id = useId();
  const points = plot.series.flatMap((s) => s.points);
  function bounds(values: number[]): [number, number] {
    let min = Math.min(...values),
      max = Math.max(...values);
    if (min === max) {
      const pad = Math.abs(min) * 0.1 || 1;
      min -= pad;
      max += pad;
    }
    return [min, max];
  }
  function scale([min, max]: [number, number], start: number, end: number, unitsPerPixel: number) {
    const span = Math.max(max - min, Math.abs(end - start) * unitsPerPixel);
    const lower = min + (max - min - span) / 2;
    return {
      min: lower,
      max: lower + span,
      pixel: (value: number) => start + ((value - lower) / span) * (end - start),
    };
  }
  const xb = bounds(points.map((p) => p[0])),
    yb = bounds(points.map((p) => p[1]));
  const common = plot.equalScale ? Math.max((xb[1] - xb[0]) / 470, (yb[1] - yb[0]) / 183) : 0;
  const x = scale(xb, 67, 537, common),
    y = scale(yb, 213, 30, common);
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  return (
    <figure className="practice-plot">
      <figcaption id={id}>{plot.title}</figcaption>
      <svg viewBox="0 0 570 264" role="img" aria-labelledby={id}>
        <rect width="570" height="264" fill="#fff" />
        {ticks.map((q) => {
          const a = x.min * (1 - q) + x.max * q,
            b = y.min * (1 - q) + y.max * q;
          return (
            <g key={q}>
              <path
                d={'M' + x.pixel(a) + ' 30V213 M67 ' + y.pixel(b) + 'H537'}
                fill="none"
                stroke="#d7e2da"
              />
              <text x={x.pixel(a)} y="233" textAnchor="middle">
                {format(a)}
              </text>
              <text x="59" y={y.pixel(b) + 4} textAnchor="end">
                {format(b)}
              </text>
            </g>
          );
        })}
        {x.min < 0 && x.max > 0 && (
          <line x1={x.pixel(0)} y1="30" x2={x.pixel(0)} y2="213" stroke="#98b4a6" strokeWidth="1.3" />
        )}
        {y.min < 0 && y.max > 0 && (
          <line x1="67" y1={y.pixel(0)} x2="537" y2={y.pixel(0)} stroke="#98b4a6" strokeWidth="1.3" />
        )}
        <text x="66" y="18">
          {plot.yLabel}
        </text>
        <text x="302" y="255" textAnchor="middle">
          {plot.xLabel}
        </text>
        {plot.series.map((s, i) => (
          <g key={i}>
            <polyline
              fill="none"
              stroke={colors[i % colors.length]}
              strokeWidth="2.6"
              strokeDasharray={dashes[i % dashes.length]}
              points={s.points.map((p) => x.pixel(p[0]) + ',' + y.pixel(p[1])).join(' ')}
            />
            {s.points.length <= 25 &&
              s.points.map(([a, b], j) => (
                <circle r="3.4" key={j} cx={x.pixel(a)} cy={y.pixel(b)} fill={colors[i % colors.length]}>
                  <title>{s.label + ' · (' + format(a) + '; ' + format(b) + ')'}</title>
                </circle>
              ))}
          </g>
        ))}
      </svg>
      <div className="practice-legend">
        {plot.series.map((s, i) => (
          <span key={i}>
            <i style={{ background: colors[i % colors.length] }} />
            {s.label}
          </span>
        ))}
      </div>
      <details className="plot-data">
        <summary>Coordinate della figura</summary>
        {plot.series.map((s, i) => (
          <p key={i}>
            <strong>{s.label}</strong> ·{' '}
            {s.points.map((p) => '(' + format(p[0]) + '; ' + format(p[1]) + ')').join(' · ')}
          </p>
        ))}
      </details>
    </figure>
  );
}
