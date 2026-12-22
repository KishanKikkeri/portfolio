import Link from "next/link";
import { Reveal } from "@/components/animation/Reveal";
import { TextReveal } from "@/components/animation/TextReveal";
import { getFeaturedAchievements } from "@/data/achievements";

export function Impact() {
  return (
    <section className="chapter impact">
      <div className="chapter-head">
        <div>
          <p className="micro">03 / Impact</p>
          <TextReveal
            as="h2"
            text="Recognition & results"
            className="headline"
          />
        </div>
        <Link href="/achievements">All achievements →</Link>
      </div>
      {getFeaturedAchievements().map((item) => (
        <Reveal key={item.id}>
          <Link
            className="award"
            href={
              item.relatedProjectSlugs?.[0]
                ? "/projects/" + item.relatedProjectSlugs[0]
                : "/achievements"
            }
          >
            <span>{item.metric}</span>
            <div>
              {item.title}
              <small>{item.organization}</small>
            </div>
            <b>→</b>
          </Link>
        </Reveal>
      ))}
    </section>
  );
}
