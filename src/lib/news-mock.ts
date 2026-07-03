import type { NewsItem } from "./news-types";

// Shown when NEWSAPI_KEY is not set so the "Related News" section is populated.
export const MOCK_NEWS: NewsItem[] = [
  {
    title: "USMNT name roster for upcoming CONCACAF qualifiers",
    description:
      "The U.S. Men's National Team head coach has called up a mix of veterans and young talent ahead of a crucial qualifying window.",
    url: "https://www.ussoccer.com/",
    imageUrl:
      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=60",
    source: "US Soccer",
    publishedAt: "2026-07-03T12:00:00Z",
  },
  {
    title: "MLS playoff race tightens as season enters final stretch",
    description:
      "Several clubs remain in contention for the last postseason spots with just weeks to go in the regular season.",
    url: "https://www.mlssoccer.com/",
    imageUrl:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=60",
    source: "MLSsoccer.com",
    publishedAt: "2026-07-03T09:30:00Z",
  },
  {
    title: "US women's team continues dominant form in friendly series",
    description:
      "The USWNT extended their unbeaten run with another convincing performance in front of a sold-out crowd.",
    url: "https://www.ussoccer.com/",
    imageUrl:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=60",
    source: "US Soccer",
    publishedAt: "2026-07-02T22:15:00Z",
  },
  {
    title: "Messi's Inter Miami eye another marquee signing",
    description:
      "The Herons are reportedly in talks to add further star power to their roster this summer.",
    url: "https://www.intermiamicf.com/",
    imageUrl:
      "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=800&q=60",
    source: "ESPN",
    publishedAt: "2026-07-02T18:45:00Z",
  },
  {
    title: "2026 World Cup host cities ramp up preparations",
    description:
      "Organizers across the United States detail stadium upgrades and fan-zone plans ahead of the tournament.",
    url: "https://www.fifa.com/",
    imageUrl:
      "https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=800&q=60",
    source: "FIFA",
    publishedAt: "2026-07-02T14:00:00Z",
  },
  {
    title: "College soccer standouts headline this year's MLS SuperDraft class",
    description:
      "A new wave of American talent is set to make the jump to the professional ranks.",
    url: "https://www.mlssoccer.com/",
    imageUrl:
      "https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=800&q=60",
    source: "MLSsoccer.com",
    publishedAt: "2026-07-01T20:30:00Z",
  },
];
