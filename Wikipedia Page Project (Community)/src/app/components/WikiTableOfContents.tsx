interface TOCItem {
  title: string;
  level: number;
}

interface WikiTableOfContentsProps {
  items: TOCItem[];
}

export function WikiTableOfContents({ items }: WikiTableOfContentsProps) {
  return (
    <div className="border border-[#a2a9b1] bg-[#f8f9fa] p-4 mb-6 inline-block">
      <div className="font-semibold mb-2">Contents</div>
      <ol className="list-none">
        {items.map((item, index) => (
          <li key={index} className={`${item.level === 2 ? "ml-4" : ""}`}>
            <a
              href={`#${item.title.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-[#0645ad] hover:underline"
            >
              {item.level === 1 && `${index + 1} `}
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
