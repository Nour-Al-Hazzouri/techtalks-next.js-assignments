interface ClubTitleProps {
  name: string;
}

export function ClubTitle({ name }: ClubTitleProps) {
  return (
    <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
      {name}
    </h1>
  );
}
