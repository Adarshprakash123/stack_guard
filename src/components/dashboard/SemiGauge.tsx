type SingleProps = {
  variant: "single";
  value: number;
  max?: number;
  fill: string;
  centerTitle: string;
  centerSubtitle?: string;
};

type StackedProps = {
  variant: "stacked";
  parts: { value: number; fill: string }[];
  max?: number;
  centerTitle: string;
  centerSubtitle?: string;
};

type SemiGaugeProps = SingleProps | StackedProps;

function polarToXY(
  cx: number,
  cy: number,
  r: number,
  angleDeg: number
) {
  const rad = (angleDeg * Math.PI) / 180;

  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function arcPath(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
) {
  const s = polarToXY(cx, cy, r, startDeg);
  const e = polarToXY(cx, cy, r, endDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`;
}

function labelFontSize(text: string) {
  return text.length >= 6 ? "text-5xl" : "text-[3.6rem]";
}

export function SemiGauge(props: SemiGaugeProps) {
  const max = props.max ?? 100;
  const centerX = 100;
  const centerY = 110;
  const radius = 80;
  const circumferenceDegrees = 180;
  const clamped = (value: number) => Math.max(0, Math.min(value, max));

  const segments =
    props.variant === "single"
      ? [{ value: clamped(props.value), fill: props.fill }]
      : props.parts.map((part) => ({
          value: clamped(part.value),
          fill: part.fill,
        }));
  const arcSegments = segments.reduce<{
    currentAngle: number;
    arcs: { fill: string; path: string; key: string }[];
  }>(
    (acc, segment, index) => {
      const sweep = (segment.value / max) * circumferenceDegrees;
      const endAngle = acc.currentAngle + sweep;

      acc.arcs.push({
        fill: segment.fill,
        path: arcPath(centerX, centerY, radius, acc.currentAngle, endAngle),
        key: `${index}:${endAngle}`,
      });

      return {
        currentAngle: endAngle,
        arcs: acc.arcs,
      };
    },
    { currentAngle: 180, arcs: [] }
  ).arcs;

  return (
    <div className="relative mx-auto w-full max-w-[390px]">
      <svg
        viewBox="0 0 200 120"
        className="mx-auto block h-[186px] w-full"
        aria-hidden
      >
        <path
          d={arcPath(centerX, centerY, radius, 180, 360)}
          fill="none"
          stroke="#d1d5db"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {arcSegments.map((segment) => (
          <path
            key={segment.key}
            d={segment.path}
            fill="none"
            stroke={segment.fill}
            strokeWidth="12"
            strokeLinecap="round"
          />
        ))}
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center text-center">
        <p
          className={`font-semibold leading-none tracking-tight text-gray-900 ${labelFontSize(
            props.centerTitle
          )}`}
        >
          {props.centerTitle}
        </p>
        {props.centerSubtitle ? (
          <p className="mt-2 text-[18px] leading-none text-gray-500">
            {props.centerSubtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}
