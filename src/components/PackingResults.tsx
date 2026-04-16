import { use } from "react";
import { ListSection } from "./ListSection";

export function PackingResults({ promise }: { promise: Promise<any> }) {
  const data = use(promise);

  return (
    <div className="grid gap-6 animate-in fade-in duration-500">
      <ListSection title="Essentials" items={data.essentials} />
      <ListSection title="Optionals" items={data.optionals} variant="outline" />
    </div>
  );
}
