interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="mb-12 max-w-2xl">
      {eyebrow ? (
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-muted">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="font-display text-4xl font-semibold sm:text-5xl">{title}</h1>
      {description ? (
        <p className="mt-4 text-lg text-muted">{description}</p>
      ) : null}
    </header>
  );
}
