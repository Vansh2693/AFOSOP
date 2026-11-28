import Reveal from "@/components/Reveal";

interface FeaturedVideo {
  id: string;
  url: string;
  tag: string;
  title: string;
  subtitle: string;
}

const FEATURED_VIDEOS: FeaturedVideo[] = [
  {
    id: "AvbXDIRzu8k",
    url: "https://youtu.be/AvbXDIRzu8k?si=c4o229HL-xEoaMZR",
    tag: "Interview & PIQ",
    title:
      "SSB PIQ Explained: What the Interviewing Officer Actually Sees",
    subtitle:
      "By Lt Col Ganesh Babu (ex-GTO) — how your PIQ shapes cross-questioning in the IO room.",
  },
  {
    id: "xgTYN0RBLJs",
    url: "https://youtu.be/xgTYN0RBLJs?si=zhdkBzmBAgqYca95",
    tag: "SSB Strategy",
    title: "Right Strategy to prepare for the SSB Interview",
    subtitle:
      "A clear, ground-tested roadmap focused on real training rather than memorized shortcuts.",
  },
  {
    id: "8Ljt4IJPrRk",
    url: "https://youtu.be/8Ljt4IJPrRk?si=f4FtX0Q9rrd8cZtl",
    tag: "Service Entry • ACC",
    title: "ACC-119: Step-by-Step approach to SSB Preparation",
    subtitle:
      "Actionable guidance for serving soldiers transitioning from rank to commissioned officer.",
  },
];

export default function YouTubeSection() {
  return (
    <section
      id="youtube"
      className="border-t border-[#526B50]/20 bg-white py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#243B2E]/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#526B50] uppercase">
                AFOSOP on YouTube &bull; Most Watched Briefings
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#243B2E] sm:text-4xl">
                Real SSB Insights Straight From Lt Col Ganesh Sir
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#243B2E]/80">
                Explore our most-watched sessions on PIQ depth, authentic SSB
                strategy, and Service Entry preparation.
              </p>
            </div>
            <a
              href="https://www.youtube.com/@afosop"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center border border-[#243B2E] bg-[#F2F3EA] px-5 py-3 text-xs font-extrabold tracking-[0.14em] text-[#243B2E] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#243B2E] hover:text-[#EABF35]"
            >
              Visit @afosop Channel{" "}
              <span className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-1">
                &rarr;
              </span>
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {FEATURED_VIDEOS.map((video, idx) => (
            <Reveal key={video.id} delayMs={idx * 90}>
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between border border-[#526B50]/25 bg-[#F2F3EA]/50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#243B2E]/50 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="relative aspect-video w-full overflow-hidden bg-[#243B2E]">
                    <img
                      src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                      alt={video.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#243B2E]/75 via-[#243B2E]/15 to-transparent transition-opacity duration-300 group-hover:opacity-85" />

                    <span className="absolute top-3 left-3 bg-[#243B2E]/90 px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#EABF35] uppercase">
                      {video.tag}
                    </span>

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EABF35] text-[#243B2E] shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="ml-0.5 h-5 w-5"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pb-4">
                    <h3 className="font-display text-lg font-extrabold leading-snug text-[#243B2E] transition-colors group-hover:text-[#526B50]">
                      {video.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#243B2E]/80">
                      {video.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mx-6 mb-6 flex items-center justify-between border-t border-[#526B50]/15 pt-4 text-xs font-extrabold tracking-[0.14em] text-[#243B2E] uppercase">
                  <span>Watch on YouTube</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
