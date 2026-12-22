import { LeafIcon } from "./icons";

function ValuesGroup() {
  return (
    <div className="values-group">
      <span>SAÚDE DIGESTIVA</span><LeafIcon />
      <span>RECOMPOSIÇÃO CORPORAL</span><LeafIcon />
      <span>RIO MAR TRADE CENTER · RECIFE</span><LeafIcon />
    </div>
  );
}

export function ValuesMarquee() {
  return (
    <div className="values-strip" aria-hidden="true" data-motion-zone>
      <div className="values-track" aria-hidden="true">
        <ValuesGroup />
        <ValuesGroup />
      </div>
    </div>
  );
}
