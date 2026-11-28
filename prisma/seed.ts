import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const caseStudies = [
    {
      slug: "rohan-sharma-3x-conference-out-cds-recommended",
      candidateName: "Rohan Sharma",
      entryVertical: "CDS",
      board: "19 SSB Allahabad",
      attemptNumber: 4,
      recommendationStatus: "Recommended (AIR 28)",
      headline: "From 3x Conference Out to Recommended: Breaking Template-Driven Psych Habits",
      summary:
        "A three-time Conference Out CDS repeater who had memorized over 200 SRTs and TAT plots from coaching booklets, creating a severe PIQ-Psych mismatch.",
      challenge:
        "Assessors spotted rehearsed heroism in TAT and SRTs that contradicted Rohan's quiet, analytical background in his PIQ.",
      intervention:
        "Under Lt Col Ganesh Sir's 1-on-1 de-programming, Rohan discarded all pre-written templates, rebuilt his self-description honestly, and practiced spontaneous responses anchored to real NCC and college incidents.",
      outcome:
        "Recommended in his 4th attempt from 19 SSB Allahabad with consistent performance across Psychology, GTO, and Personal Interview.",
      mentorNotes:
        "Once Rohan stopped trying to sound like a textbook hero and acted like himself, his genuine organizing ability stood out immediately.",
      featured: true,
      published: true,
    },
    {
      slug: "nk-arvind-kumar-acc-service-entry-recommended",
      candidateName: "Nk Arvind Kumar",
      entryVertical: "OTHER",
      board: "22 SSB Bhopal",
      attemptNumber: 2,
      recommendationStatus: "Recommended (ACC Entry)",
      headline: "ACC Service Entry Breakthrough: Translating Field Experience into OLQ Clarity",
      summary:
        "An in-service Army Cadet College (ACC) candidate struggling to articulate unit-level leadership without sounding rigid or overly deferential in GTO and IO.",
      challenge:
        "Strong practical grit on the ground, but hesitation in English GD expression and a tendency to defer to louder group members during PGT.",
      intervention:
        "Focused on structured 60-second PPDT narration, crisp Hinglish-to-English thought organization, and calm execution of workable ideas in GTO tasks.",
      outcome:
        "Recommended from 22 SSB Bhopal for ACC Wing, IMA Dehradun.",
      mentorNotes:
        "Service candidates already possess stamina and duty-orientation; they only need structured expression and confidence to lead peers.",
      featured: true,
      published: true,
    },
    {
      slug: "ananya-deshmukh-afcat-fresher-recommended",
      candidateName: "Ananya Deshmukh",
      entryVertical: "AFCAT",
      board: "2 AFSB Mysore",
      attemptNumber: 1,
      recommendationStatus: "Recommended (Flying Branch)",
      headline: "First-Attempt AFCAT Recommendation by Avoiding Coaching Clichés from Day 1",
      summary:
        "A final-year engineering fresher who joined AFOSOP before touching any generic SSB guidebooks, preserving 100% originality across Stage 1 and Stage 2.",
      challenge:
        "Zero prior SSB exposure and uncertainty about how to balance technical academic depth with Air Force operational awareness.",
      intervention:
        "Completed AFOSOP's foundation diagnostic, daily OIR/PPDT drills, honest PIQ mapping, and realistic mock interviews with Lt Col Ganesh Sir.",
      outcome:
        "Cleared Stage 1 and recommended on her very first attempt at 2 AFSB Mysore.",
      mentorNotes:
        "Freshers have the cleanest slate—protecting their originality is half the battle won.",
      featured: false,
      published: true,
    },
  ];

  for (const cs of caseStudies) {
    await prisma.caseStudy.upsert({
      where: { slug: cs.slug },
      update: cs,
      create: cs,
    });
  }

  const guides = [
    {
      slug: "why-memorized-srt-tat-templates-cause-conference-out",
      title: "Why Memorized SRT & TAT Templates Cause Repeated Conference Outs",
      category: "PSYCHOLOGY",
      entryVertical: "CDS",
      excerpt:
        "Assessors read thousands of dossiers a year. Learn why borrowed 'coaching hero' stories trigger PIQ-Psych mismatches and how to write authentic responses.",
      content: `## The Hidden Trap of Sample Booklets

Most repeaters assume they were Conference Out because their stories were not 'heroic' enough. In reality, the Psychologist cross-checks your TAT, WAT, and SRT patterns against your PIQ and the Interviewing Officer's assessment.

### 3 Signs You Are Too Rote-Dependent
1. **Unrealistic Protagonists**: Every TAT hero solves a flood, catches a thief, and tops an exam in 4 minutes.
2. **Identical SRT Reactions**: Starting every situation with "He immediately informed the police and..." regardless of context.
3. **PIQ-Psych Disconnect**: Claiming high outdoor initiative in TAT while leaving hobbies and sports blank in the PIQ.

### The AFOSOP Originality Protocol
- Write from your own lived context (college, family, NCC, sports, workplace).
- Keep actions proportionate to the problem and time available.
- Review your PIQ every week so your subconscious responses match your real habits.`,
      readTimeMinutes: 6,
      author: "Lt Col Ganesh Sir",
      published: true,
    },
    {
      slug: "piq-form-mastery-how-io-reads-your-life-story",
      title: "PIQ Form Mastery: How the Interviewing Officer Reads Your Life Story",
      category: "INTERVIEW",
      entryVertical: "NDA",
      excerpt:
        "Your Personal Information Questionnaire (PIQ) is the blueprint for your 45-minute Personal Interview. Here is how to audit every column before reporting.",
      content: `## Your PIQ Is Your Interview Script

Before you even walk into the IO's room, the Interviewing Officer has spent 10 minutes studying your PIQ. Every gap, exaggerated hobby, or vague achievement invites probing cross-questions.

### Key Areas Assessors Scrutinize
- **Academic Consistency**: Sudden drops in 12th or graduation marks require honest ownership, not excuses.
- **Positions of Responsibility**: Be ready to explain *what you actually organized* and *one conflict you resolved*.
- **Hobbies vs. Time-Pass**: Never write "Reading" or "Cricket" unless you can discuss recent specifics with genuine interest.

### Action Step
Print a blank PIQ, fill it truthfully, and have someone ask you "Why?" and "How?" on every single line.`,
      readTimeMinutes: 5,
      author: "Lt Col Ganesh Sir",
      published: true,
    },
    {
      slug: "gto-ground-reality-cooperation-beats-loud-dominance",
      title: "GTO Ground Reality: Why Calm Cooperation Beats Loud Dominance",
      category: "GTO",
      entryVertical: "TES",
      excerpt:
        "Shouting in Group Discussion or hogging the plank in PGT does not show leadership. Understand what the GTO actually rewards on the ground.",
      content: `## Leadership Without Noise

A common myth among SSB aspirants is that whoever speaks first and loudest in GD or Group Planning Exercise gets noticed. In truth, the GTO looks for **effective intelligence, social adaptability, and cooperation**.

### What Works in GTO Tasks
1. **Listen Before Speaking**: Acknowledge a valid point made by a teammate before adding yours.
2. **Workable Ideas Over Flashy Ideas**: In PGT and HGT, simple load-bearing structures executed quickly beat complex theories.
3. **Stay Composed Under Pressure**: When the GTO raises the difficulty or cuts time, keep your tone steady and supportive.`,
      readTimeMinutes: 5,
      author: "Lt Col Ganesh Sir",
      published: true,
    },
  ];

  for (const guide of guides) {
    await prisma.guide.upsert({
      where: { slug: guide.slug },
      update: guide,
      create: guide,
    });
  }

  console.log("Seeded 3 AFOSOP Case Studies and 3 SEO Guides successfully.");
}

main()
  .catch((error) => {
    console.error("Prisma seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
