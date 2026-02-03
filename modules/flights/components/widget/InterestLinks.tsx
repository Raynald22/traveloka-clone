interface InterestLinksProps {
  items: string[];
}

export function InterestLinks({ items }: InterestLinksProps) {
  return (
    <div className="grid gap-x-8 gap-y-5 md:grid-cols-5">
      {items.map((item) => (
        <a
          key={item}
          href="#"
          className="text-sm text-zinc-600 hover:text-blue-600 hover:underline"
        >
          {item}
        </a>
      ))}
    </div>
  );
}
