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
  },
};

export const posts: JournalPost[] = [
  {
    slug: "25-days-embracing-change",
    title: "Embracing Change",
    series: "25 Days of Christmas",
    seriesDay: 1,
    excerpt:
      "After decades of avoiding shellfish, I tested allergy free today. A reflection on how a choice becomes a habit, a habit becomes a lifestyle, and what opens up when that ends.",
    content: `> We live in a wondrous flow of birth and death.
> The end of one experience is the beginning of the next experience,
> Which quickly comes to its own end,
> Leading to a new beginning.
> -- Pema Ch\u00f6dr\u00f6n

![Autumn leaves turning deep red against the bare trees](/images/journal/embracing-change.jpg)

After consuming a half dozen shrimp and under observation in the allergist office today, I tested allergy free to shellfish and was told I have \u201coutgrown\u201d it. What began decades ago with repeated allergic reactions, and what convinced me to change my diet out of fear of an anaphylactic response, has now ended. This is both disorienting and liberating!

What makes me pause is how my choice created a habit and a habit created a lifestyle. Joyfully, it reframes my identity to food: I can cook and eat shellfish at family gatherings and order shellfish appetizers to share when dining out with friends. With this new beginning, a deeper awareness has opened in my heart. By embracing change, it creates space for growth, and the kindness and support of loved ones connects me to gratitude.

---

## Roasted Shrimp Cocktail

For something new, try Roasted Shrimp Cocktail by Ina Garten for an easy holiday appetizer.

### For the Shrimp

- 2 pounds (12 to 15 count) shrimp
- 1 tablespoon good olive oil
- 1/2 teaspoon kosher salt
- 1/2 teaspoon freshly ground black pepper

### For the Sauce

- 1/2 cup Heinz chili sauce
- 1/2 cup Heinz ketchup
- 3 tablespoons prepared horseradish
- 2 teaspoons freshly squeezed lemon juice
- 1/2 teaspoon Worcestershire sauce
- 1/4 teaspoon Tabasco sauce

Preheat the oven to 400 degrees.

Peel and devein the shrimp, leaving the tails on. Place them on a sheet pan with the olive oil, salt, and pepper and spread them in one layer. Roast for 8 to 10 minutes, just until pink and firm and cooked through. Set aside to cool.

For the sauce, combine the chili sauce, ketchup, horseradish, lemon juice, Worcestershire sauce, and Tabasco. Serve as a dip with the shrimp.

---

::: Breath Meditation
Change is constant. This is because the natural order of things is not sameness, but change. We can easily see this in the life cycle of plants and seasons, as buds turn into leaves that then evolve from summer green to autumn gold before they fade and fall to the winter earth. Seasonal changes are something we rely on, even look forward to. Yet we spend a lot of energy trying to resist change in our own life. But the truth is, nothing ever stays the same. Certified yoga therapist, mindfulness teacher and author, Jillian Pransky, offers a practice of breath awareness to help us learn to stay grounded and allow ourselves to move along with change rather than resist it.
:::

::: link https://www.jillianpransky.com/blog/my-favorite-technique-to-navigate-transition | jillianpransky.com
My favorite 4-minute technique to navigate transition
:::`,
    signoff: "With joy & gratitude,\nCynthia",
    date: "December 1, 2026",
    category: "Seasonal",
    image: "/images/journal/embracing-change.jpg",
    readTime: "4 min read",
  },
  {
    slug: "25-days-wonder-of-the-day",
    title: "Wonder of the Day",
    series: "25 Days of Christmas",
    seriesDay: 2,
    excerpt:
      "A leafless oak against a topaz sky, its roots mirroring its branches beneath my feet. Blueberry buckwheat pancakes, a morning stillness practice, and a poem about the whisper of ordinary moments.",
    content: `![A country road winding past autumn hillsides under a bright blue sky](/images/journal/wonder-of-the-day.jpg)

As I took a walk outside today, I was in awe of the leafless oak tree in our side yard. The golden sunlight filtered through its twisted and gnarly branches, and I took a deep breath as they reminded me of my own lungs. Its majestic canopy, spread against the backdrop of the topaz colored sky, dotted with wispy white clouds, brought me to stillness. And beneath my feet lay a mirror image of its canopy, wide and shallow, sourcing water, nutrients and oxygen. Oh, how the season invites us to breathe deep, be still and replenish our body and heart.

---

## Blueberry Buckwheat Pancakes

From The Wanderlust Kitchen, A Spiritual Guide to Healing Recipes from Around the World.

Did you know buckwheat is a seed? It\u2019s high in protein and gluten free. These will feed your belly and your soul.

### Ingredients

- 1 cup buckwheat flour
- 2 1/2 tsp baking powder
- 1/4 tsp salt
- 1 tsp ground cinnamon
- 1 cup of milk
- 1 tbsp lemon juice
- 1 tsp vanilla extract
- 2 tbsp maple syrup
- 1/2 cup of blueberries
- Coconut oil or butter

### Method

In a large bowl combine all the dry ingredients and then mix in the liquid ingredients until a smooth batter is formed. Add the blueberries, then leave the batter to rest in the fridge for 10 minutes.

Once rested, remove the batter from the refrigerator. If the mixture feels too thick, add water to loosen it.

Melt coconut oil (or butter) in a large fry pan on medium heat. Add spoonfuls of the mixture into the pan and cook for about 2 minutes until tiny bubbles form on the surface. Flip, and cook for another 2 minutes.

Enjoy with your favorite toppings.

---

::: Stillness Meditation
Start your morning with a moment of stillness. Before jumping into your daily tasks, sit quietly and breathe. As you breathe in, remind yourself that this new day is full of potential. As you breathe out, release judgements or expectations. Let this set the tone to embrace the opportunity to experience the wonder of the day.
:::

## The Whisper of Ordinary Moments

> In the quiet of a common day
> Underneath the subtle sky,
> I pause \u2014
> The world unveils its humble truths.
>
> A leaf, a shadow, a whisper of light,
> Each an echo of the infinite,
> Ordinary yet profound.
> How marvelous this simple scene!
>
> The heart softens,
> As wonder seeps through cracks of the mundane,
> And the simple act of noticing
> Becomes the greatest adventure.
> -- David B

::: link https://medium.com/%40dave.drbuni/embracing-every-day-as-an-opportunity-for-awe-a-life-lived-in-wonder-poem-guided-meditation-a444cabf0a7b | medium.com
Embracing Every Day as an Opportunity for Awe: A Life Lived in Wonder
:::`,
    signoff: "With wonder and joy,\nCynthia",
    date: "December 2, 2026",
    category: "Seasonal",
    image: "/images/journal/wonder-of-the-day.jpg",
    readTime: "4 min read",
  },
  {
    slug: "25-days-to-observe",
    title: "To Observe",
    series: "25 Days of Christmas",
    seriesDay: 3,
    excerpt:
      "An intention to allow the day to unfold rather than make things happen. On Sakshi, witness consciousness, and the heat that rises when we stop looking away.",
    content: `![A brick house at dusk with a lit Christmas tree and a pink winter sky](/images/journal/to-observe.jpg)

When I awoke to the sunrise on this new day, I set an intention to observe what it brings. Not try to make things happen, but allow things to unfold. It made me pause while in the doing of things. The eating of oatmeal with seeds, nuts and berries was warm and nourishing to my belly, when guiding students in a yoga training I felt joy in being true to my heart, and while walking at sunset, I was surrounded in blessings in the quiet of the trees and the beauty of the pink sky. It was a day of awakenings.

---

This seasonal salad is a delightful mix of colors and textures as pleasing for the eye and the belly.

::: link https://www.loveandlemons.com/beet-salad-recipe/#wprm-recipe-container-60701 | loveandlemons.com
Beet Salad with Goat Cheese and Balsamic
:::

---

## Being the Witness

In yoga philosophy, we practice being the witness \u2014 often called Sakshi, or witness consciousness \u2014 which means stepping back to observe your thoughts, emotions, bodily sensation and surroundings without judgement or getting pulled into the drama. That small pause, to observe, creates space to respond with intention rather than react from habit. [Becoming the witness](https://www.yogaforthesoulretreats.com.au/yoga-retreats-blog/becoming-witness)

::: quote Yoga International
As we pay attention to what is arising in this way, we create what is called tapas or heat. This is not necessarily a physical heat; it is a metaphorical burning, an awakening to what is really happening within the mind or the perceptions. When people first experience tapas, there is often a sense of discomfort, a desire to squirm away from the situation because it is so authentic\u2026But if we stick with the observational practice\u2026then we can gain an incredible insight into the fact that all things do change.
Simple, clear observation allows us to cut through our own layers of programming, preconception, and habitual perception. We are able to observe closely without much influence from our habitual patterns, and we also become aware of those times when we are driven completely by our old habits of mind and body. Gradually we train both body and mind to be awake, and, little by little, we decondition ourselves from the habits that keep us dull and stuck in the routine of our own suffering.
We cultivate the ability to observe clearly and\u2026our own body\u2026becomes a laboratory of consciousness, a field of exploration into the truth of our own existence so that, figuratively speaking, our body becomes a temple for open awareness.
:::

::: link https://yogainternational.com/article/view/powers-of-observation/ | yogainternational.com
Powers of Observation
:::`,
    signoff: "With love & light,\nCynthia",
    date: "December 3, 2026",
    category: "Seasonal",
    image: "/images/journal/to-observe.jpg",
    readTime: "4 min read",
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
