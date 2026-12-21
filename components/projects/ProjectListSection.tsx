interface ProjectListSectionProps {
  title: string;
  items: string[];
}

export function ProjectListSection({ title, items }: ProjectListSectionProps) {
  return (
    <div>
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <ul className="mt-3 flex max-w-2xl flex-col gap-2 text-base text-muted">
        {items.map((item) => (
          <li key={item} className="pl-4 -indent-4">
            <span aria-hidden="true">– </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
