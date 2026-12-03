import seedling from "@/assets/journal-seedling.jpg";
import studio from "@/assets/journal-studio.jpg";
import canopy from "@/assets/journal-canopy.jpg";
import sketchbook from "@/assets/journal-sketchbook.jpg";
import shore from "@/assets/journal-shore.jpg";
import bird from "@/assets/journal-bird.jpg";
import digitalPaint from "@/assets/digital-painting.jpg";
import frost from "@/assets/photo-frost.jpg";

export type PostCategory = "Notes" | "Photography" | "Writing" | "Practice" | "Poems";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  date: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  /** Paragraphs; a line starting with "## " renders as a subheading and "> " as a pull quote. */
  body: string[];
};

export const categories: PostCategory[] = ["Notes", "Photography", "Writing", "Practice","Poems"];

export const posts: Post[] = [
  {
    slug: "the-work-before-the-work",
    title: "The work before the work",
    excerpt:
      "Nothing good has ever arrived on the first frame. The warm-up is not wasted — it is the price of the picture.",
    category: "Notes",
    date: "2026-08-18",
    readingMinutes: 4,
    image: seedling,
    imageAlt: "Ink and wash drawing of a seedling growing out of a cracked stone",
    body: [
      "There is a stretch at the beginning of every project that looks like nothing. You walk the same street twice. You make forty exposures you will never show anyone. You letter the same word eleven times and hate all of it.",
      "For years I thought that stretch was a flaw in how I worked. Now I think it is the work.",
      "## Warming the hand",
      "A drawing hand needs about twenty minutes before it stops being polite. An eye needs about the same. Until then you are photographing what you already know — the composition you have made before, the light you have already been paid for.",
      "> The first hour buys the second hour. That is its whole job.",
      "So I have stopped counting the early frames as failures and started counting them as fee. It changed how the afternoons go.",
      "## A practical version",
      "Arrive early. Make the obvious picture on purpose so it stops asking to be made. Then stay twenty minutes past the point where you would normally pack up, because that is where the unfamiliar thing tends to be waiting.",
    ],
  },
  {
    slug: "notes-on-grey-light",
    title: "Notes on grey light",
    excerpt:
      "Overcast days are treated as a loss. They are the most generous light a photographer is ever handed.",
    category: "Photography",
    date: "2026-07-30",
    readingMinutes: 5,
    image: canopy,
    imageAlt: "Looking up into a canopy of tall trees against a pale sky",
    body: [
      "Golden hour has a marketing department. Grey light does not, which is a shame, because grey light will do almost anything you ask of it.",
      "## What it gives you",
      "It removes the argument between highlight and shadow, so texture becomes the subject. Wet stone. Bark. A face. Fabric. Everything that depends on surface rather than drama gets easier.",
      "It also removes the clock. A cloudy day is eight usable hours instead of forty usable minutes, which means you can be patient, and patience is worth more than any lens.",
      "> Bright light tells you where to point. Flat light asks you what you actually find interesting.",
      "## Where it fails",
      "Distance. Grey light flattens depth, so anything that needs layers — a ridgeline, a street receding — will look thinner than it felt. Solve it with a foreground you can touch, not with contrast added later.",
      "Expose a third of a stop under, protect the whites, and let the greys stay grey. The temptation to crush them into a fake moodiness is the only real mistake available here.",
    ],
  },
  {
    slug: "the-shape-of-a-good-margin",
    title: "The shape of a good margin",
    excerpt:
      "Everything I know about layout came from framing prints: the empty part is not empty, it is the instrument.",
    category: "Writing",
    date: "2026-07-04",
    readingMinutes: 3,
    image: sketchbook,
    imageAlt: "Open sketchbook with graphite letterform studies and a mechanical pencil",
    body: [
      "A print with a mean margin looks cheap no matter how good the picture is. A print with a generous margin looks considered even when the picture is ordinary. This is unfair and completely reliable.",
      "## The rule I actually use",
      "Bottom margin slightly deeper than the top. Sides equal. Never let the image sit dead centre — the eye reads centred as accidental and weighted as deliberate.",
      "The same holds on a page and on a screen. Whitespace is not the absence of design; it is the part of the design that sets the tempo.",
      "> If you cannot decide how much space to leave, leave more. Nobody has ever complained about air.",
      "It took me an embarrassing number of years to accept that most of my layout problems were quantity problems, not arrangement problems.",
    ],
  },
  {
    slug: "keeping-a-field-book",
    title: "Keeping a field book",
    excerpt:
      "One notebook, no system, ten years. What survives is not the good ideas — it is the small observations.",
    category: "Practice",
    date: "2026-06-11",
    readingMinutes: 4,
    image: studio,
    imageAlt: "Empty wooden chair beside a tall studio window with dust in the light",
    body: [
      "I keep one notebook at a time and I do not organise it. Sketches, exposure notes, prices, a bad idea for a title, the name of a colour I saw on a wall in a town I will not go back to.",
      "## Why the mess works",
      "A tidy system encourages you to only write down the things that fit the system. A messy book takes anything, and the anything is where the work comes from later.",
      "When a book fills up I read it once, front to back, and copy out perhaps five lines. Everything else has done its job by having been written at all.",
      "> The point of writing it down is not to remember it. It is to have noticed it.",
      "## The five lines",
      "They are almost never conclusions. They are usually observations so small I would be embarrassed to say them out loud — the way shadow behaves on lime plaster, how people stand when they think a picture is finished.",
      "Those are the lines that turn into pictures two years later.",
    ],
  },
  {
    slug: "prints-should-outlive-you",
    title: "Prints should outlive you",
    excerpt:
      "Paper, ink, mounting, storage. The unglamorous decisions that determine whether a picture exists in fifty years.",
    category: "Writing",
    date: "2026-05-22",
    readingMinutes: 6,
    image:digitalPaint,
    imageAlt: "Abstract torn paper collage in bone white, black and burnt ochre",
    body: [
      "A file is not a photograph. A file is an instruction for making one. The photograph is the object on the wall, and objects have material politics.",
      "## Paper first",
      "Cotton rag, acid free, no optical brighteners. Brighteners make a print look crisp in the shop and slightly wrong in a decade as they fade unevenly. A slightly warmer, quieter sheet ages honestly.",
      "## Then the edition",
      "Small editions are not scarcity theatre if you actually honour them. Number them, record them, and keep one archive print you never sell so there is always a reference for what the picture was meant to look like.",
      "> Sign the front lightly and write everything else on the back: date, paper, edition, place.",
      "## Storage is the real test",
      "Flat, dark, dry, interleaved with tissue. Most damage happens in the eighteen months a print spends waiting to be framed, not in the years it spends on a wall.",
      "None of this is romantic. It is just the difference between making pictures and making things.",
    ],
  },
  {
    slug: "one-frame-a-day",
    title: "One frame a day",
    excerpt: "A year of making a single deliberate exposure, and what it fixed that no course had.",
    category: "Photography",
    date: "2026-04-09",
    readingMinutes: 4,
    image: frost,
    imageAlt: "Frost crystals forming on the edge of a single dark leaf",
    body: [
      "For a year I allowed myself one exposure a day. Not one keeper — one shutter actuation. If I wasted it at nine in the morning, the day was over.",
      "## What it changed",
      "Everything moved earlier. The decisions that used to happen in editing had to happen while standing there: where to stand, what to leave out, whether the thing was actually interesting or merely available.",
      "By month three I was walking past far more than I photographed, and enjoying it more.",
      "> Scarcity does not make you a better photographer. It makes you an honest one, which is most of it.",
      "## What it cost",
      "Sequences. You cannot photograph a moving thing on one frame, so people and weather largely fell out of the year. I would not do it twice in a row for that reason.",
      "But I would recommend a month of it to anyone who feels their pictures are getting louder without getting better.",
    ],
  },
  {
    slug: "on-being-quiet-in-public",
    title: "On being quiet in public",
    excerpt: "Working slowly in a medium that rewards volume, and making peace with a small audience.",
    category: "Notes",
    date: "2026-03-02",
    readingMinutes: 3,
    image: bird,
    imageAlt: "Minimal ink line drawing of a single bird resting on a bare branch",
    body: [
      "The honest version: publishing less has cost me reach and bought me work I am not embarrassed by. I am not sure that is a trade everyone should make, but it is the one I keep making.",
      "## Small is a real number",
      "Two hundred people who read the whole thing is a room. A room is enough to keep a studio alive if you treat the room properly — answer the emails, ship the prints well, tell them what you are working on before it is finished.",
      "> Nobody in the room came for volume. They came because something was made with attention.",
      "So the journal stays slow. Roughly monthly, sometimes not, and never to fill a slot.",
    ],
  },
  {
    slug: "the-last-twenty-minutes",
    title: "The last twenty minutes",
    excerpt:
      "Every location gives up one more picture after you have decided to leave. Here is how to collect it.",
    category: "Practice",
    date: "2026-01-26",
    readingMinutes: 4,
    image: shore,
    imageAlt: "Long exposure of grey sea meeting pale sand at dusk with a single dark rock",
    body: [
      "Packing up is a state of mind and it is the most productive one available. The pressure is off, the shot list is done, and you start looking at things instead of for things.",
      "## Make the rule mechanical",
      "When the bag is closed, set a timer for twenty minutes and keep one camera out. No searching, no walking far. Stand still and turn around slowly.",
      "Half of the pictures I still like were made in that window, usually facing the direction I had my back to all afternoon.",
      "> The location was never the subject. Your attention was.",
      "## Then actually stop",
      "Twenty minutes, not two hours. The value comes from the deadline as much as the extension — an unbounded end to a shoot just dilutes the whole day.",
    ],
  },
];

export const sortedPosts = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function relatedPosts(slug: string, limit = 3): Post[] {
  const current = getPost(slug);
  if (!current) return sortedPosts.slice(0, limit);
  const sameCategory = sortedPosts.filter((p) => p.slug !== slug && p.category === current.category);
  const rest = sortedPosts.filter((p) => p.slug !== slug && p.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
