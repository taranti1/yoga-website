export interface JournalPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
  /** Optional series this post belongs to, e.g. "25 Days of Christmas". */
  series?: string;
  /** Day number within the series. */
  seriesDay?: number;
  /** Sign-off used at the end of the post and in the email version. */
  signoff?: string;
  /**
   * Draft posts are hidden from the blog index, from "Continue Reading", and
   * from search engines. The page still works at its own URL so you can
   * preview it and send the email version. Delete this line to publish.
   */
  draft?: boolean;
}

export interface JournalSeries {
  description: string;
  /**
   * A draft series is hidden from the blog index entirely, whatever the
   * individual posts say. Delete this line on the day it goes live.
   */
  draft?: boolean;
}

/** Series shown with their own header on the blog index. */
export const series: Record<string, JournalSeries> = {
  "25 Days of Christmas": {
    description:
      "A short daily offering through December: a reflection, a poem, a recipe, and something to carry with you into the season.",
    // Goes live December 1 — remove this line to show the section publicly.
    draft: true,
  },
};

export const posts: JournalPost[] = [
  {
    slug: "25-days-oh-christmas-tree",
    title: "Oh, Christmas Tree\u2026",
    draft: true,
    series: "25 Days of Christmas",
    seriesDay: 1,
    excerpt:
      "Hundreds of firs standing rootless and regal under strings of lights, a Mary Oliver poem, and a cup of golden milk to warm you after a brisk December walk.",
    content: `Yesterday, Tom and I drove with Thomas and his girlfriend, Samantha, to the Great Swamp Nursery to buy a pine tree to bring into our home. It was an awesome sight to see hundreds of Fraser firs, Balsam firs and Douglas firs, cut at the base of their trunks, knowing they have been grown for this purpose. As their triangular shape cast shadows under the strings of lights, their power to amaze and restore balance made me pause as they stood row by row, rootless and regal. Oh, Christmas tree\u2026

![Fraser fir branches in close detail](/images/journal/christmas-tree.jpg)

## When I Am Among the Trees

> When I am among the trees,
> especially the willows and the honey locust,
> equally the beech, the oaks and the pines,
> they give off such hints of gladness.
> I would almost say that they save me, and daily.
>
> I am so distant from the hope of myself,
> in which I have goodness, and discernment,
> and never hurry through the world
> but walk slowly, and bow often.
>
> Around me the trees stir in their leaves
> and call out, \u201cStay awhile.\u201d
> The light flows from their branches.
>
> And they call again, \u201cIt\u2019s simple,\u201d they say,
> \u201cand you too have come
> into the world to do this, to go easy, to be filled
> with light, and to shine.\u201d
> -- Mary Oliver

---

To warm up after a brisk December walk, try this recipe for Golden Milk that uses turmeric, cinnamon and honey.

::: link https://downshiftology.com/recipes/turmeric-milk-dairy-free/ | downshiftology.com
Golden Milk (Turmeric Milk)
:::

::: Reflection
Ayurveda, an Indian system of holistic healing, encourages spending time outdoors, connecting with the earth, and breathing fresh air. Walking barefoot on the grass, soaking up sunlight, or listening to the natural sounds around us can ground us in nature\u2019s embrace, calming our nervous system and reducing stress. This connection with nature\u2019s elements helps us feel centered and reminds us of the beauty and simplicity of living in harmony with the world. [Finding harmony and health through Ayurveda](https://www.purushaayurveda.com/articles/finding-harmony-and-health-through-ayurveda)
:::`,
    signoff: "With love & light for a season so bright,\nCynthia",
    date: "December 1, 2026",
    category: "Seasonal",
    image: "/images/journal/christmas-tree.jpg",
    readTime: "3 min read",
  },
  {
    slug: "breathwork-techniques-calm-nervous-system",
    title: "5 Breathwork Techniques to Calm Your Nervous System",
    excerpt:
      "Your breath is the most powerful tool you carry with you everywhere. These five simple techniques can shift you from fight-or-flight to rest-and-restore in minutes.",
    content: `Your breath is always with you, and it's one of the most powerful tools you have for regulating your nervous system. When we're stressed, our breathing becomes shallow and rapid, signaling danger to the body. By consciously changing how we breathe, we can activate the parasympathetic nervous system and invite calm back in.

Here are five techniques I teach in my classes and recommend to my private clients:

## 1. Extended Exhale Breathing

The simplest and most accessible technique. Inhale for a count of 4, then exhale for a count of 6 or 8. By making the exhale longer than the inhale, you directly stimulate the vagus nerve and signal safety to your nervous system. Try this for 2-3 minutes whenever you feel anxious or overwhelmed.

## 2. Box Breathing (Sama Vritti)

Inhale for 4 counts, hold for 4 counts, exhale for 4 counts, hold for 4 counts. This square pattern creates a rhythm that anchors your attention and calms racing thoughts. It's the technique used by Navy SEALs for a reason: it works under pressure.

## 3. Alternate Nostril Breathing (Nadi Shodhana)

This traditional pranayama technique balances the left and right hemispheres of the brain. Using your thumb and ring finger, alternate closing each nostril as you breathe. Even 5 minutes of this practice can shift your entire state.

## 4. Physiological Sigh

Discovered by neuroscientists at Stanford, this is the fastest way to calm down in real-time. Take a double inhale through the nose (one regular breath, then a short "sip" of air on top), followed by a long exhale through the mouth. Even one cycle can reduce stress.

## 5. Humming Bee Breath (Bhramari)

Close your ears with your thumbs, gently close your eyes, and hum on each exhale. The vibration of humming stimulates the vagus nerve and creates a deeply soothing internal sensation. This is especially helpful for anxiety and insomnia.

Start with just one technique and practice it daily for a week. You'll be amazed at how something so simple can transform how you feel.`,
    date: "March 10, 2026",
    category: "Wellness",
    image: "/images/yoga/class-4.jpg",
    readTime: "4 min read",
  },
  {
    slug: "what-happens-during-reiki-session",
    title: "What Actually Happens During a Reiki Session",
    excerpt:
      "If you've been curious about reiki but aren't sure what to expect, this is for you. I'm pulling back the curtain on what a session with me actually looks like.",
    content: `One of the most common things I hear from new clients is, "I'm curious about reiki, but I have no idea what actually happens." I love this question, because it gives me a chance to demystify something that can feel unfamiliar but is actually beautifully simple.

## Before Your Session

When you arrive, we'll sit together for a few minutes and talk. I want to understand what's going on in your life: what brought you here, what you're feeling in your body, and what you're hoping to experience. There's no wrong answer. Some people come for physical pain, others for emotional support, and many simply because they feel called to try it.

You'll stay fully clothed and lie down on a comfortable massage table. I'll cover you with a blanket, put on soft music, and dim the lights.

## During the Session

I'll place my hands lightly on or just above different areas of your body, starting at your head and moving down. I follow the traditional Usui hand positions, which correspond to the major chakras and energy centers, but I also let my intuition guide me to areas that need attention.

What will you feel? Everyone's experience is different. Common sensations include warmth or tingling in the hands, a feeling of deep relaxation (many people fall asleep), gentle waves of emotion, or subtle shifts in energy. Some people see colors behind their closed eyes. Others feel nothing physical but notice a profound sense of peace afterward.

There's no right or wrong experience. The energy goes where it needs to go.

## After Your Session

When we finish, I'll give you a few moments to slowly come back. We'll talk about what came up, and I may share any intuitive impressions I received, and you can share your experience. I'll offer suggestions for self-care in the hours and days following your session.

Most people feel deeply relaxed, clear-headed, and lighter after a session. Some notice shifts continuing for several days as the energy integrates. I always recommend drinking plenty of water and being gentle with yourself.

Reiki isn't about believing in anything. It's about being open to receiving. If you've been curious, I encourage you to trust that curiosity.`,
    date: "February 24, 2026",
    category: "Reiki",
    image: "/images/reiki/training/training-1.jpg",
    readTime: "5 min read",
  },
  {
    slug: "creating-home-practice",
    title: "Creating a Home Practice: Start With 10 Minutes",
    excerpt:
      "You don't need a dedicated yoga room or a full hour to practice at home. All you need is ten minutes, a little space, and the willingness to show up.",
    content: `I hear this all the time: "I want to practice at home, but I don't know where to start." The good news is that a meaningful home practice doesn't require a perfect setup, a full hour, or advanced knowledge. It just requires showing up, even for ten minutes.

## Why Ten Minutes?

Ten minutes is long enough to shift your state but short enough that your mind can't talk you out of it. When we set unrealistic expectations (an hour of practice every morning), we often end up doing nothing. Ten minutes removes the barrier. And here's the secret: once you're on your mat, you'll often find yourself staying longer.

## A Simple 10-Minute Framework

Here's the framework I share with my students:

**Minutes 1-2: Arrive**
Sit or lie down. Close your eyes. Take five deep breaths. Feel your body make contact with the ground. You don't need to "clear your mind." Just notice what's there.

**Minutes 3-6: Move**
Choose 3-4 simple poses that feel good in your body. Some suggestions: Cat-Cow to wake up the spine, a gentle twist, a forward fold, and a hip opener like Pigeon or Reclined Butterfly. Hold each for 5-8 breaths. Don't worry about sequencing, just move intuitively.

**Minutes 7-9: Stillness**
Choose one pose to hold for 2-3 minutes. A supported Reclined Butterfly or Legs Up the Wall are wonderful options. Use a pillow or blankets for comfort. Let yourself soften and receive.

**Minute 10: Close**
Return to seated. Take three deep breaths. Place your hands on your heart. Set a simple intention for your day. Thank yourself for showing up.

## Tips for Consistency

Pick a time that works with your life, not against it. Morning works for some, evening for others. The best time is the time you'll actually do it.

Create a small dedicated space if you can, even a corner with a rolled-up mat and a candle. Having a visual cue makes a big difference.

Be kind to yourself on the days you skip. The practice is about returning, not perfection.

Your mat is always there waiting for you. Start with ten minutes. Start today.`,
    date: "February 10, 2026",
    category: "Yoga",
    image: "/images/yoga/private-session.jpg",
    readTime: "4 min read",
  },
];

/** Posts that should appear anywhere public. */
export function publishedPosts(): JournalPost[] {
  return posts.filter(
    (post) => !post.draft && !(post.series && series[post.series]?.draft),
  );
}

/** True when a post should be hidden from listings and search engines. */
export function isDraft(post: JournalPost): boolean {
  return Boolean(post.draft || (post.series && series[post.series]?.draft));
}
