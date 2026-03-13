import { Reveal } from "@/components/Reveal";

type CardItem = {
  title: string;
  text: string;
};

type CardGridProps = {
  items: CardItem[];
};

export function CardGrid({ items }: CardGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item, index) => (
        <Reveal key={item.title} delay={index * 0.08}>
          <article className="h-full rounded-[2rem] border border-white/60 bg-white/75 p-8 shadow-soft backdrop-blur">
            <h3 className="font-serif text-2xl text-ink">{item.title}</h3>
            <p className="mt-4 text-base leading-8 text-ink/70">{item.text}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
