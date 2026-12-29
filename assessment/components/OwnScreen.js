import BackLink from "./BackLink";

export default function OwnScreen({ role, chosen, list, onPick, onBack }) {
  return (
    <div className="screen own">
      <BackLink onClick={onBack} />
      <h1 tabIndex={-1} data-focus>{role.ask === "stream" ? "What do you study?" : "What do you work in?"}</h1>
      <p className="lead">Choose one. We&apos;ll ask about this in the test.</p>
      <ul className="pills card">
        {list.map((x) => (
          <li key={x.key}><button type="button" className={`pill${chosen === x.key ? " on" : ""}`} onClick={() => onPick(x.key)}>{x.name}</button></li>
        ))}
      </ul>
    </div>
  );
}
