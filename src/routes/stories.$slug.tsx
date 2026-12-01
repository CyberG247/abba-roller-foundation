import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Trophy, Eye, ExternalLink, Heart } from "lucide-react";

import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { DonateBand, Section } from "@/components/site/blocks";
import { cn, formatDate } from "@/lib/utils";
import { CMS_PLACEHOLDER, stories } from "@/data/site";
import {
  dutseSchoolGallery,
  kanoHumanitarianGallery,
  tournamentGallery,
  type FieldPhoto,
} from "@/data/galleries";

export const Route = createFileRoute("/stories/$slug")({
  loader: ({ params }) => {
    const story = stories.find((item) => item.slug === params.slug);
    if (!story) throw notFound();
    return { story };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Story not found — Abba Roller Foundation" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${loaderData.story.title} — Abba Roller Foundation`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.story.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.story.excerpt },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: StoryDetail,
});

interface ShowcaseConfig {
  eyebrow: string;
  title: string;
  linkLabel: string;
  to: "/relief" | "/gallery";
  hash?: string;
  accentClass: string;
  icon: "trophy" | "eye" | "heart";
  photos: FieldPhoto[];
  containFit?: boolean;
}

function getShowcaseConfig(slug: string): ShowcaseConfig | null {
  if (slug === "grassroots-football-championship-peace-cup") {
    return {
      eyebrow: "Tournament Photo Gallery",
      title: "Matchday Moments & Ceremony Records",
      linkLabel: "View Championship Section",
      to: "/relief",
      hash: "football-tournament",
      accentClass: "text-amber-600",
      icon: "trophy",
      photos: tournamentGallery,
    };
  }
  if (slug === "visually-impaired-school-dutse-jigawa") {
    return {
      eyebrow: "Outreach Documentation",
      title: "Field Photography from Dutse School",
      linkLabel: "View Dutse Outreach Section",
      to: "/relief",
      hash: "dutse-outreach",
      accentClass: "text-green-deep",
      icon: "eye",
      photos: dutseSchoolGallery,
      containFit: true,
    };
  }
  if (slug === "expert-alliance-hospital-kano-hijab-outreach") {
    return {
      eyebrow: "Hospital Outreach Gallery",
      title: "Expert Alliance Hospital & Partner Hospital Photographs",
      linkLabel: "View Full Field Gallery",
      to: "/gallery",
      accentClass: "text-brand-red",
      icon: "heart",
      photos: kanoHumanitarianGallery.filter((p) => p.category === "Hospital Support & Dignity"),
      containFit: true,
    };
  }
  if (slug === "naibawa-kano-1000-pads-buckets-food-bowls") {
    return {
      eyebrow: "Naibawa Relief Documentation",
      title: "1,000 Sanitary Pads, Shower Buckets & Food Bowls",
      linkLabel: "View Full Field Gallery",
      to: "/gallery",
      accentClass: "text-green-deep",
      icon: "heart",
      photos: kanoHumanitarianGallery.filter((p) => p.category === "Hygiene & Household Relief"),
      containFit: true,
    };
  }
  return null;
}

function StoryDetail() {
  const { story } = Route.useLoaderData();
  const showcase = getShowcaseConfig(story.slug);

  return (
    <>
      <PageHeader
        eyebrow={story.category}
        title={story.title}
        lede={story.excerpt}
        crumbs={[{ label: "Stories", to: "/stories" }, { label: story.title }]}
      >
        <p className="text-sm text-on-dark-muted">
          {story.author} ·{" "}
          {story.date === CMS_PLACEHOLDER ? (
            <span>Date to be confirmed</span>
          ) : (
            <time dateTime={story.date}>{formatDate(story.date)}</time>
          )}{" "}
          · {story.readingTime}
        </p>
      </PageHeader>

      <Section>
        <article className="mx-auto max-w-3xl">
          <Reveal>
            <img
              src={story.image}
              alt={story.imageAlt}
              width={1200}
              height={800}
              className={cn(
                "aspect-[3/2] w-full object-cover rounded-xs shadow-md",
                story.imagePosition || "object-center",
              )}
            />
          </Reveal>
          <div className="mt-10 space-y-6 text-base leading-relaxed text-muted-foreground">
            {story.body.map((block: string) =>
              block.startsWith("## ") ? (
                <Reveal
                  key={block}
                  as="h2"
                  className="pt-4 font-display text-2xl font-bold text-ink"
                >
                  {block.replace("## ", "")}
                </Reveal>
              ) : (
                <Reveal key={block} as="p">
                  {block}
                </Reveal>
              ),
            )}
          </div>

          {showcase && (
            <div className="mt-14 border-t border-hairline pt-10">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div
                    className={cn(
                      "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider mb-1",
                      showcase.accentClass,
                    )}
                  >
                    {showcase.icon === "trophy" ? (
                      <Trophy className="size-3.5" />
                    ) : showcase.icon === "eye" ? (
                      <Eye className="size-3.5" />
                    ) : (
                      <Heart className="size-3.5" />
                    )}
                    <span>{showcase.eyebrow}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-ink">{showcase.title}</h3>
                </div>
                <Link
                  to={showcase.to}
                  {...(showcase.hash ? { hash: showcase.hash } : {})}
                  className={cn(
                    "text-xs font-bold hover:underline inline-flex items-center gap-1",
                    showcase.accentClass,
                  )}
                >
                  <span>{showcase.linkLabel}</span>
                  <ExternalLink className="size-3" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {showcase.photos.map((photo) => (
                  <div
                    key={photo.id}
                    className="overflow-hidden rounded-xs border border-hairline bg-surface shadow-2xs group"
                  >
                    {showcase.containFit ? (
                      <div className="relative aspect-[4/3] overflow-hidden bg-slate-950 flex items-center justify-center">
                        <img
                          src={photo.src}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 size-full object-cover blur-2xl opacity-40 scale-110 pointer-events-none select-none"
                        />
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="relative z-10 max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105 select-none"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[4/3] overflow-hidden bg-surface-muted">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="p-3">
                      <span
                        className={cn("text-[11px] font-bold block mb-1", showcase.accentClass)}
                      >
                        {photo.category}
                      </span>
                      <p className="text-xs font-bold text-ink line-clamp-1">{photo.title}</p>
                      <p className="text-[11px] text-ink-soft mt-1 line-clamp-2">{photo.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>
      </Section>

      <DonateBand />
    </>
  );
}
