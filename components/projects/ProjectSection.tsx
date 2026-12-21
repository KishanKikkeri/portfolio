interface ProjectSectionProps {
  title: string;
  body: string;
}

export function ProjectSection({ title, body }: ProjectSectionProps) {
  return (
    <div>
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <p className="mt-3 max-w-2xl text-base text-muted">{body}</p>
    </div>
  );
}
