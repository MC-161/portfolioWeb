// A figure set large and light, with an optional unit, like an instrument readout.
export default function Num({ value, unit, className = '' }: { value: string; unit?: string; className?: string }) {
  return (
    <span className={`num ${className}`}>
      {value}
      {unit && <span className="num__u">{unit}</span>}
    </span>
  );
}
