// pages/Learn.jsx

const resourceGroups = [
  {
    id: "tools",
    title: "Tools",
    description:
      "Practical tools for drafting, analysing matchups, planning tactics, and reviewing tournament performance.",
    resources: [
      {
        title: "MOBA Tactical Board",
        label: "Strategy & coaching",
        description:
          "Plan team strategies and explain tactics visually. Includes hero movement, matchup and synergy views, win-rate estimates, animated states, and drawing tools for arrows, circles, and paths.",
        href: "https://kovaslt.github.io/moba-tactical-board/",
        action: "Open the Tactical Board",
      },
      {
        title: "HoK Draft Simulator",
        label: "Drafting",
        description:
          "Practise tournament-style Global Ban & Pick. Explore win-probability estimates based on professional match data and find VODs of historically similar drafts.",
        href: "https://kovaslt.github.io/drafting-simulator/",
        action: "Open the Simulator",
      },
      {
        title: "Hero Counters & Partners",
        label: "Hero matchups",
        description:
          "Explore hero counters and strong partners to make more informed picks, build team compositions, and prepare for the enemy draft.",
        href: "https://kovaslt.github.io/Hero_counters_and_partners/",
        action: "Explore Hero Matchups",
      },
      {
        title: "Tournament Stats Manager",
        label: "Match analysis",
        description:
          "Organise tournament match data and keep track of team and player performance across your events.",
        href: "https://kovaslt.github.io/Tournament-Stats-Manager/",
        action: "Open Stats Manager",
      },
    ],
  },
  {
    id: "learning-material",
    title: "Learning Material",
    description:
      "Community handbooks, professional coaching, player masterclasses, and competitive match analysis to help you develop your game understanding and decision-making.",
    resources: [
      {
        title: "Art of MOBA",
        label: "Community handbook",
        description:
          "A handbook for playing in a community team, covering rotations, tactics, tricks, terminology, and the fundamentals of coordinated play.",
        href: "https://kovaslt.github.io/art-of-moba/",
        action: "Read the Handbook",
      },
      {
        title: "AOV META",
        label: "AoV · professional match analysis",
        description:
          "Learn from professional Arena of Valor matches through breakdowns of macro, drafting, rotations, win conditions, and team strategies. Most videos are in Vietnamese.",
        href: "https://www.youtube.com/@AOVMeta",
        action: "Visit YouTube Channel",
      },
      {
        title: "Master the Basics",
        label: "MLBB · professional coach",
        description:
          "Hero and role guides, rotations, decision-making, and gameplay analysis from Aniel Jiandani, a professional MLBB coach and former Blacklist International coach.",
        href: "https://www.youtube.com/@masterthebasics",
        action: "Visit YouTube Channel",
      },
      {
        title: "TOPLEVELMLBB",
        label: "MLBB · pro video library",
        description:
          "Professional-level lessons from former Blacklist International player Coach Steve and Coach Kevier. Covers practical topics such as roaming, team-fight execution, macro, and objective control. Includes free lessons and paid content.",
        href: "https://toplevelmlbb.com/pro-videos.php",
        action: "Browse Video Library",
      },
      {
        title: "Wild Rift Esports — Rift Guides",
        label: "Wild Rift · pro-player guides",
        description:
          "A guide series produced for Riot's Wild Rift Esports project, featuring competitive players sharing champion-specific techniques and practical gameplay advice.",
        href: "https://www.riftguides.de/wildriftesports-portfolio",
        action: "Explore Rift Guides",
      },
      {
        title: "Wild Rift Masterclass with Faker",
        label: "Wild Rift · pro-player masterclass",
        description:
          "A Riot-published lesson in which T1's Faker introduces Ryze in Wild Rift and explains the champion's strengths and gameplay. Published in April 2025; check newer patch information for current champion details.",
        href: "https://www.youtube.com/watch?v=Y4RG4csYot0",
        action: "Watch the Masterclass",
      },
    ],
  },
  {
    id: "mini-games",
    title: "Mini-games",
    description:
      "Train specific skills through short, practical challenges. Compete with yourself and build habits that carry into real matches.",
    resources: [
      {
        title: "MOBA Expert — Word Trial",
        label: "Game knowledge",
        description:
          "Practise MOBA terminology with word-scramble challenges, letter guessing, multiple-choice questions, and crossword-style puzzles.",
        href: "https://kovaslt.github.io/moba-expert/",
        action: "Play the Games",
      },
      {
        title: "Map Awareness Trainer",
        label: "Map awareness",
        description:
          "Test your ability to notice and locate information on the minimap. A quick exercise for sharpening visual attention and map-reading skills.",
        href: "https://kovaslt.github.io/Map-awareness/",
        action: "Train Map Awareness",
      },
    ],
  },
  {
    id: "recommended",
    title: "Recommended Channels & Websites",
    description:
      "Learn from official resources and the wider community. This section can also feature ETIC players and teams who share streams, match analysis, and coaching content.",
    resources: [
      {
        title: "Honor of Kings — Official Game Guides",
        label: "Official website",
        description:
          "The official Honor of Kings guide hub, with game guides and pro guides to help you learn the basics and develop more advanced skills.",
        href: "https://www.honorofkings.com/global-en/tutorial.html",
        action: "Visit Official Guides",
      },
      {
        title: "Honor of Kings — Official YouTube",
        label: "Official channel",
        description:
          "Follow the official channel for game updates, announcements, videos, and other Honor of Kings content.",
        href: "https://www.youtube.com/c/HonorofKingsOfficial",
        action: "Visit YouTube Channel",
      },
      {
        title: "Mobile Games Network",
        label: "ETIC match coverage",
        description:
          "A community creator who has published ETIC match commentary, including coverage of Hussars vs Vindex. Visit the channel for more mobile gaming content.",
        href: "https://www.youtube.com/@MobileGamesNetwork",
        action: "Visit YouTube Channel",
      },
    ],
    channelGroups: [
      {
        platform: "TikTok",
        resources: [
          {
            title: "DPS Kaji",
            label: "TikTok creator",
            description:
              "Community creator profile shared with the ETIC player development library.",
            href: "https://www.tiktok.com/@dps.kaji",
            action: "Open TikTok Profile",
          },
          {
            title: "Kovas",
            label: "TikTok creator",
            description:
              "Community creator profile shared with the ETIC player development library.",
            href: "https://www.tiktok.com/@vdx.kovas",
            action: "Open TikTok Profile",
          },
          {
            title: "Naeyo",
            label: "TikTok creator",
            description:
              "Community creator profile shared with the ETIC player development library.",
            href: "https://www.tiktok.com/@eclipt00",
            action: "Open TikTok Profile",
          },
        ],
      },
      {
        platform: "Twitch",
        resources: [
          {
            title: "Acalonis",
            label: "Twitch streamer",
            description:
              "Community streamer channel shared with the ETIC player development library.",
            href: "https://www.twitch.tv/acalonis",
            action: "Open Twitch Channel",
          },
          {
            title: "Dragonsk1ng",
            label: "Twitch streamer",
            description:
              "Community streamer channel shared with the ETIC player development library.",
            href: "https://www.twitch.tv/dragonsk1ng",
            action: "Open Twitch Channel",
          },
          {
            title: "LightBringer",
            label: "Twitch streamer",
            description:
              "Community streamer channel shared with the ETIC player development library.",
            href: "https://www.twitch.tv/lightbringermoba",
            action: "Open Twitch Channel",
          },
        ],
      },
      {
        platform: "YouTube",
        resources: [
          {
            title: "Fission",
            label: "YouTube creator",
            description:
              "Community creator channel shared with the ETIC player development library.",
            href: "https://www.youtube.com/@IamFission",
            action: "Open YouTube Channel",
          },
          {
            title: "JonSnow",
            label: "YouTube creator",
            description:
              "Community creator channel shared with the ETIC player development library.",
            href: "https://www.youtube.com/@JonSnow_ghaith",
            action: "Open YouTube Channel",
          },
          {
            title: "Team Vindex",
            label: "YouTube team channel",
            description:
              "Team channel for Team Vindex, shared as part of the ETIC community directory.",
            href: "https://www.youtube.com/@TeamVindex",
            action: "Open YouTube Channel",
          },
        ],
      },
    ],
  },
];

const ResourceCard = ({ title, label, description, href, action }) => (
  <article className="guide-card rtr-card flex h-full flex-col">
    <div className="mb-3">
      <span className="inline-flex rounded-full border border-indigo-400/20 bg-indigo-400/10 px-2.5 py-1 text-xs font-medium text-indigo-300">
        {label}
      </span>
    </div>
    <h3 className="text-lg font-semibold text-white">{title}</h3>
    <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-300">
      {description}
    </p>
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-indigo-400 transition-colors hover:text-indigo-300"
    >
      {action} <span aria-hidden="true">&rarr;</span>
    </a>
  </article>
);

const Learn = () => {
  return (
    <div className="learn-hub space-y-10">
      <header className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/80 p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300">
          ETIC Community Resources
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">
          Player Development Library
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-300 md:text-base">
          Everything in one place to help you grow as a player. Explore practical
          tools, study professional lessons, train your awareness, and discover
          useful resources from across the mobile MOBA community.
        </p>

        <nav aria-label="Library categories" className="mt-6 flex flex-wrap gap-2">
          {resourceGroups.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm font-medium text-gray-200 transition-colors hover:border-indigo-400/50 hover:bg-indigo-400/10 hover:text-white"
            >
              {group.title}
            </a>
          ))}
        </nav>
      </header>

      {resourceGroups.map((group) => (
        <section
          key={group.id}
          id={group.id}
          className="topic-category scroll-mt-24"
          aria-labelledby={`${group.id}-heading`}
        >
          <div className="mb-5">
            <h2
              id={`${group.id}-heading`}
              className="text-2xl font-bold text-white"
            >
              {group.title}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-400">
              {group.description}
            </p>
          </div>

          <div className="cards-grid grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {group.resources.map((resource) => (
              <ResourceCard key={resource.title} {...resource} />
            ))}
          </div>

          {group.id === "recommended" && group.channelGroups && (
            <div className="mt-8 space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  ETIC Community Channels
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-400">
                  Follow players, creators, and teams from the community. Channels
                  are grouped by platform and listed alphabetically.
                </p>
              </div>

              {group.channelGroups.map((channelGroup) => (
                <div key={channelGroup.platform}>
                  <h4 className="mb-4 text-lg font-semibold text-gray-200">
                    {channelGroup.platform}
                  </h4>
                  <div className="cards-grid grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {channelGroup.resources.map((resource) => (
                      <ResourceCard key={resource.title} {...resource} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
};

export default Learn;
