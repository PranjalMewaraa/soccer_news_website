import { PrismaClient, type Category } from "@prisma/client";

const prisma = new PrismaClient();

type Seed = {
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  author: string;
  imageUrl: string;
  featured?: boolean;
};

const IMG = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=70`;

const articles: Seed[] = [
  {
    title: "Portugal edge Croatia in stoppage-time thriller to reach the last 16",
    excerpt:
      "Late drama, VAR controversy, and a Gonçalo Ramos winner see Portugal overcome Croatia in a pulsating encounter.",
    content:
      "Portugal booked their place in the knockout rounds with a dramatic stoppage-time victory over a resilient Croatia side.\n\nThe game swung on a contentious VAR decision midway through the second half, before Gonçalo Ramos struck the decisive blow deep into added time.\n\n\"I had a feeling there would be a penalty,\" said the match-winner afterwards, as Portugal's players celebrated wildly in front of their travelling supporters.\n\nCroatia will rue their missed chances, having dominated large spells of the contest without finding a cutting edge.",
    category: "WORLD_CUP",
    author: "Marco Silva",
    imageUrl: IMG("photo-1522778119026-d647f0596c20"),
    featured: true,
  },
  {
    title: "Spain cruise past Austria to reach World Cup last 16",
    excerpt:
      "A clinical Spanish display sees them top the group with a game to spare.",
    content:
      "Spain produced a commanding performance to brush aside Austria and secure top spot in their group.\n\nGoals in either half sealed a comfortable evening, with the midfield pulling the strings from the first whistle.\n\nThe result extends Spain's unbeaten run and marks them out as genuine contenders.",
    category: "WORLD_CUP",
    author: "Elena Ruiz",
    imageUrl: IMG("photo-1518604666860-9ed391f76460"),
  },
  {
    title: "Tonali set for Tottenham as £100m move nears completion",
    excerpt:
      "Sandro Tonali is closing in on a move to Tottenham worth up to £100 million.",
    content:
      "Tottenham are closing in on the signing of Sandro Tonali in a deal that could rise to £100 million.\n\nThe Italy international has been a long-term target, with Roberto De Zerbi's influence proving pivotal in the player's thinking.\n\nPersonal terms are understood to be all but agreed, with a medical to follow in the coming days.",
    category: "TRANSFERS",
    author: "James Whitfield",
    imageUrl: IMG("photo-1508098682722-e99c43a406b2"),
  },
  {
    title: "OFFICIAL: Bayern sign Ismael Saibari from PSV in €55m deal",
    excerpt:
      "Bayern Munich have confirmed the signing of the PSV midfielder on a five-year contract.",
    content:
      "Bayern Munich have completed the signing of Ismael Saibari from PSV Eindhoven in a deal worth an initial €55 million.\n\nThe midfielder has signed a five-year contract and becomes the club's marquee summer addition.\n\n\"This is a dream move,\" Saibari said at his unveiling. \"Bayern is one of the biggest clubs in the world.\"",
    category: "TRANSFERS",
    author: "Hans Becker",
    imageUrl: IMG("photo-1551958219-acbc608c6377"),
  },
  {
    title: "Barcelona regain financial freedom under LaLiga 1:1 rule",
    excerpt:
      "Barcelona are set to operate under LaLiga's 1:1 spending rule after meeting the regulation's requirements.",
    content:
      "Barcelona have moved back under LaLiga's 1:1 financial fair play rule, granting them greater flexibility in the transfer market.\n\nThe development clears the path for new registrations and could accelerate the club's summer plans.\n\nSporting director sources describe the news as a significant boost heading into the new campaign.",
    category: "LALIGA",
    author: "Carla Mendez",
    imageUrl: IMG("photo-1493924567089-f28de63a9f34"),
  },
  {
    title: "Man City approached over surprise Camavinga move",
    excerpt:
      "Real Madrid have reportedly offered Eduardo Camavinga to Manchester City as the Spanish giants look to reshape their squad.",
    content:
      "Manchester City have been approached over a surprise deal for Real Madrid midfielder Eduardo Camavinga.\n\nThe France international has been offered to the Premier League champions as part of Madrid's summer reshuffle.\n\nCity are said to be weighing up the opportunity, though no formal talks have taken place.",
    category: "PREMIER_LEAGUE",
    author: "Daniel Foster",
    imageUrl: IMG("photo-1431324155629-1a6deb1dec8d"),
  },
  {
    title: "Juventus step up Randal Kolo Muani pursuit with improved offer",
    excerpt:
      "Juventus are pushing to accelerate a permanent move for the PSG forward.",
    content:
      "Juventus have tabled an improved offer in their bid to sign Randal Kolo Muani on a permanent basis.\n\nThe forward impressed during a loan spell and is keen on a return to Turin.\n\nNegotiations with Paris Saint-Germain are said to be progressing steadily.",
    category: "SERIE_A",
    author: "Luca Bianchi",
    imageUrl: IMG("photo-1459865264687-595d652de67e"),
  },
  {
    title: "Klopp emerges as favourite to replace Nagelsmann as Germany boss",
    excerpt:
      "Jürgen Klopp has reportedly emerged as the leading candidate to take charge of Germany.",
    content:
      "Jürgen Klopp is the frontrunner to become Germany's next head coach following Julian Nagelsmann's departure.\n\nThe former Liverpool manager remains a hugely popular figure in his homeland.\n\nTalks are said to be at an early stage, but momentum is building behind the appointment.",
    category: "BUNDESLIGA",
    author: "Greta Hoffmann",
    imageUrl: IMG("photo-1577223625816-7546f13df25d"),
  },
  {
    title: "Newcastle agree €50m deal for Hoffenheim winger Bazoumana Touré",
    excerpt:
      "Newcastle United have reached an agreement for the highly-rated Ivorian winger.",
    content:
      "Newcastle United have agreed a €50 million deal to sign Hoffenheim winger Bazoumana Touré.\n\nThe Ivory Coast international has been one of the standout performers in the Bundesliga this season.\n\nA medical is expected to be scheduled shortly as the Magpies bolster their attacking options.",
    category: "PREMIER_LEAGUE",
    author: "Sophie Clarke",
    imageUrl: IMG("photo-1579952363873-27f3bade9f55"),
  },
];

async function main() {
  console.log("Seeding articles…");
  // Reset featured flags then insert.
  for (const a of articles) {
    const base = a.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .slice(0, 80);
    await prisma.article.upsert({
      where: { slug: base },
      update: {},
      create: { ...a, slug: base },
    });
  }
  console.log(`Done. ${articles.length} articles ensured.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
