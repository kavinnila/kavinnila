import { Check } from "lucide-react";
import { Section } from "@/components/site/Layout";
import { bucketList, bucketListIntro } from "@/data/bucketlist";


export function BucketList() {
  return (
    <Section className="mt-28">
      <div className="hairline-top pt-8">
        <p className="eyebrow">{bucketListIntro.eyebrow}</p>
        <h2 className="display-lg mt-3">{bucketListIntro.title}</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">{bucketListIntro.lead}</p>
      </div>

      <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {bucketList.map((item) => (
          <li key={item.title} className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className={`mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border border-foreground ${
                item.done ? "bg-foreground text-background" : ""
              }`}
            >
              {item.done && <Check className="size-3.5" strokeWidth={2} />}
            </span>
            <div>
              <p className={`font-display text-xl ${item.done ? "text-muted-foreground line-through" : ""}`}>
                {item.title}
                <span className="sr-only">{item.done ? " (done)" : " (not yet)"}</span>
              </p>
              {item.note && <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
