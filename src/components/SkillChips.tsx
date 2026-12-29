import { skillGroups } from "@/data/skills";
import { TagList } from "./TagList";

export function SkillChips() {
  return (
    <dl className="grid gap-5 sm:grid-cols-2">
      {skillGroups.map((g) => (
        <div key={g.label}>
          <dt className="mb-2 text-xs font-semibold uppercase tracking-widest text-mist">{g.label}</dt>
          <dd>
            <TagList tags={g.skills} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
