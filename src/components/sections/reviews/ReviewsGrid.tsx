import { Star } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Icon, { type IconName } from "@/components/kit/Icon";
import MakroTitle from "@/components/kit/MakroTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ReviewItem = {
  quote: string;
  name: string;
  role?: string;
  service?: string;
  rating?: number;
};

type ReviewsGridProps = {
  tag?: { text: string; icon?: IconName };
  title: string;
  highlight?: string;
  description?: string;
  items: ReviewItem[];
  cta?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;
const HEADER_VIEW = { once: true, margin: "0px 0px -8% 0px" } as const;
const CARD_VIEW = { once: true, margin: "0px 0px -8% 0px" } as const;

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

const StarRating = ({ rating }: { rating: number }) => {
  const value = Math.max(1, Math.min(5, Math.round(rating)));
  return (
    <div
      role="img"
      aria-label={`${value} out of 5 stars`}
      className="flex items-center gap-0.5 text-accent"
    >
      {Array.from({ length: 5 }, (_, slot) => (
        <Star
          key={`star-${slot + 1}`}
          aria-hidden="true"
          className={cn("size-4 shrink-0", slot < value ? "fill-accent text-accent" : "fill-transparent text-muted-foreground/40")}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
};

const ReviewsGrid = ({
  tag,
  title,
  highlight,
  description,
  items,
  cta,
  ariaLabel,
  className,
}: ReviewsGridProps) => {
  const reduce = useReducedMotion();

  if (items.length === 0) return null;

  return (
    <section
      aria-label={ariaLabel ?? [title, highlight].filter(Boolean).join(" ")}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,5vw,4rem)]">
        <div className="flex flex-col items-center gap-5 text-center">
          {tag && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={HEADER_VIEW}
              transition={SPRING}
              className="flex items-center gap-2 rounded-full bg-secondary py-1 pl-2.5 pr-3.5 text-secondary-foreground"
            >
              <Icon name={tag.icon ?? "star"} aria-hidden="true" className="size-4 shrink-0 text-accent" strokeWidth={1.75} />
              <p className="whitespace-nowrap text-[length:var(--text-label)] leading-[1.5]">{tag.text}</p>
            </motion.div>
          )}
          <MakroTitle
            text={title}
            highlight={highlight}
            className="max-w-[16em] text-[length:var(--text-h1)] leading-[1.2] tracking-[var(--heading-tracking)]"
          />
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 72 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={HEADER_VIEW}
              transition={{ ...SPRING, delay: 0.1 }}
              className="max-w-[36em] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground [overflow-wrap:anywhere]"
            >
              {description}
            </motion.p>
          )}
        </div>

        <ul className="grid grid-cols-1 gap-[clamp(0.75rem,1.2vw,1rem)] sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <motion.li
              key={`${item.name}-${item.service ?? item.role ?? index}`}
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={CARD_VIEW}
              transition={{ ...SPRING, delay: (index % 3) * 0.08 }}
              className="flex min-w-0"
            >
              <figure className="flex h-full w-full min-w-0 flex-col justify-between gap-[clamp(1.5rem,2.5vw,2rem)] rounded-[var(--radius-card)] border border-border bg-card p-[clamp(1.25rem,2.2vw,1.75rem)] text-card-foreground transition-colors duration-300 hover:border-accent/35">
                <div className="flex flex-col gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <StarRating rating={item.rating ?? 5} />
                    {item.service && (
                      <p className="whitespace-nowrap rounded-full bg-background px-3 py-1 text-[length:var(--text-small)] leading-[1.35] text-muted-foreground">
                        {item.service}
                      </p>
                    )}
                  </div>
                  <blockquote>
                    <p className="text-[length:var(--text-body-lg)] leading-[1.55] text-pretty text-foreground [overflow-wrap:anywhere]">
                      “{item.quote}”
                    </p>
                  </blockquote>
                </div>

                <figcaption className="flex items-center gap-3.5 border-t border-border pt-4">
                  <p
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[length:var(--text-small)] leading-none tracking-[0.02em] text-accent"
                  >
                    {getInitials(item.name)}
                  </p>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <p className="text-[length:var(--text-body)] leading-[1.35] text-card-foreground [overflow-wrap:anywhere]">
                      {item.name}
                    </p>
                    {item.role && (
                      <p className="text-[length:var(--text-small)] leading-[1.4] text-muted-foreground [overflow-wrap:anywhere]">
                        {item.role}
                      </p>
                    )}
                  </div>
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </ul>

        {cta && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={CARD_VIEW}
            transition={{ ...SPRING, delay: 0.12 }}
            className="flex justify-center"
          >
            <a href={cta.href} className="btn-primary">
              {cta.text}
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ReviewsGrid;
