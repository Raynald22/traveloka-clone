interface PopularLinksProps {
  items: string[];
}

export default function PopularLinks({ items }: PopularLinksProps) {
  return (
    <div className="grid gap-x-2 gap-y-2 md:grid-cols-3">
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
