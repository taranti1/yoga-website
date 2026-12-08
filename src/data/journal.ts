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
    slug: "25-days-a-pond-a-poem-and-a-prayer",
    title: "A Pond, a Poem and a Prayer",
    series: "25 Days of Christmas",
    seriesDay: 4,
    excerpt:
      "Sparrows and blue jays gathering at the pond, a Rosemerry Wahtola Trommer poem about being half open and half covered in ice, sufganiyot for Hanukkah, and Anjali Mudra.",
    content: `![Birds gathering at a small garden pond beneath evergreen branches](/images/journal/pond-poem-prayer.jpg)

This morning, our pond was a celebratory space for the sparrows, blue jays and robins to gather for a drink of water, to rest or sing a song. Through my bedroom window, the pane\u2019s reflection created a white light illuminating the sanctuary.

## Grace in All Things

> Today the pond is my teacher.
> Half open, half covered in ice.
> Look, it seems to say, it is possible
> for one body to receive the world
> and at the same time to have a boundary.
> Meanwhile, the day vacillates
> between sleet and sun,
> between warmth and damp chill.
> Meanwhile, there is this woman who
> is learning to be more like a pond
> in early December. Known and unknown.
> At the clear end, I see both silty bottom
> and reflection of cloud-thick sky.
> God, it\u2019s beautiful to be that transparent.
> But there, at the other end,
> the pond has established a limit
> in the exact shape of itself. God,
> it\u2019s beautiful, that frosty organic sheen.
> How surely it shelters the world below.
> -- Rosemerry Wahtola Trommer

---

Sufganiyot, or pillowy donuts, are eaten around the world during Hanukkah, when foods fried in oil symbolize the miracle of the oil that burned for eight days instead of one in the Hanukkah story.

::: link https://www.onceuponachef.com/recipes/sufganiyot-israeli-donuts.html | onceuponachef.com
Sufganiyot (Israeli Donuts)
:::

::: Prayer Mudra
In yoga, we join our palms in Anjali Mudra, or prayer pose, at the start and finish of each class. Joining our palms at our chest helps center our attention, balance energy and sets a silent intention.
:::

As the Hanukkah miracle is remembered by lighting candles over the next eight days, may we all pray for shared Grace and peace this season of light.`,
    signoff: "With Love & Light,\nCynthia",
    date: "December 4, 2026",
    category: "Seasonal",
    image: "/images/journal/pond-poem-prayer.jpg",
    readTime: "3 min read",
  },
  {
    slug: "25-days-staying-in",
    title: "Staying In",
    series: "25 Days of Christmas",
    seriesDay: 5,
    excerpt:
      "Amaryllis bulbs tucked in for the cold months, arancini you can make ahead, and a restorative pose called Constructive Rest for when you want to be nestled in too.",
    content: `![Three amaryllis bulbs sprouting in a white pot of dark soil](/images/journal/staying-in.jpg)

It felt good to get my hands in soil to nestle and tuck in these amaryllis bulbs for the cold months ahead. In spite of the unusually warm weather in Summit, it is the season to stay in for cozy self care. Take time to draw a bath, light a fire, or have something warm and herby steeping in your favorite mug with a soft comfy blanket. You, too, will feel nestled and tucked in and ready to bloom in early Spring.

---

## Arancini

Arancini, or stuffed rice balls, from Williams-Sonoma\u2019s Savoring Italy, can be made ahead and fried just before eating. Delicious dipped in a marinara sauce.

### Ingredients (makes 12 balls)

- 2 1/2 cups chicken broth
- Pinch of saffron threads, crumbled
- 1 cup medium grain white rice such as Arborio
- 1 tbs butter
- Salt to taste
- 1/2 cup grated Parmigiano-Reggiano cheese
- 1 whole egg plus 1 yolk
- 1 cup all purpose flour
- 2 cups fine dried bread crumbs
- 3 egg whites
- 2 oz prosciutto, chopped
- 2 oz fresh mozzarella cheese, chopped
- Vegetable or light olive oil for deep frying

### To prepare the rice

In a saucepan over high heat, combine stock and saffron and bring to a boil. Stir in the rice, butter and salt. Cover, reduce the heat to low and cook until tender, about 18 to 20 minutes. Transfer rice to a bowl and stir in cheese. Let cool slightly then stir in the whole egg and egg yolk. Let cool completely. Spread the flour and bread crumbs separately on 2 dinner plates. In a shallow bowl, lightly beat the egg whites.

### To shape

Moisten your hands with water. Scoop up 1/4 cup of the rice mixture and place it in the cupped palm of your hand. Flatten out the mixture slightly and place about 1/12 of the prosciutto and mozzarella in the center. Mold the rice over the filling, adding a bit more rice if needed to cover it completely. Shape the rice into a ball. Roll ball in the flour, then egg whites to coat completely. Finally, roll the ball in the bread crumbs. Place on a rack to dry for at least 15 minutes. Continue to make 12 balls. Rinse your hands frequently to prevent the rice from sticking to them.

### To fry

In a heavy saucepan or deep-fat fryer, pour in enough oil to cover the rice balls by 1 inch once they are added. Heat oil to 375 degrees on a deep frying thermometer or until the oil sizzles when a bit of egg white is dropped into it. With a slotted spoon or wire skimmer, gently lower a few of the rice balls into the pan; do not crowd the pan. Fry until golden brown and crisp all over, about 2 minutes. Using a slotted spoon, transfer to paper towels to drain. Keep warm while you fry the remaining balls in the same way. Arrange arancini on a warmed platter and serve immediately. Marinara sauce is a delicious accompaniment.

---

::: Inner Retreat
When you want to bring in care and kindness to your body, try this restorative yoga pose called Constructive Rest. Grab two blankets and place one folded on the floor. Lie your back on the folded blanket with knees bent, feet slightly wider than your hips, and knees resting inward together. Drape the other blanket over your legs. Place your hands on your belly and notice your breath. Take a few deep breaths and follow your long exhales. Stay here for about 5 to 10 minutes to rest in calm and quiet.
:::

For a full practice, here is a 35 minute pure restorative yoga video with Jillian Pransky, an internationally recognized restorative and mindfulness teacher.

::: link https://www.youtube.com/watch?v=pbOrvAzNUpk | youtube.com
Pure Restorative Yoga with Jillian Pransky
:::`,
    signoff: "With peace,\nCynthia",
    date: "December 5, 2026",
    category: "Seasonal",
    image: "/images/journal/staying-in.jpg",
    readTime: "5 min read",
  },
  {
    slug: "25-days-sleep-well",
    title: "Sleep Well",
    series: "25 Days of Christmas",
    seriesDay: 6,
    excerpt:
      "Photo memories of McGee, our Irish Setter who could fit anywhere, a salmon dinner that helps you rest, and yoga nidra for the state between waking and sleeping.",
    content: `![McGee, an Irish Setter, asleep upside down on a blanket](/images/journal/sleep-well-mcgee.jpg)

Photo memories of our family dog, McGee, make me smile. She was always resting in a variety of poses and places. For a 65-pound Irish Setter, she could make herself fit anywhere. My fondest memories are of her lifting her head from a nap, on the green leather chair, to watch us at the window as we pulled into the driveway. We could be out for 30 minutes or 4 hours, and the greeting was always the same: wide eyed, tail wagging, and ready to go for a walk.

![Goose resting in a wooden deck chair](/images/journal/sleep-well-goose.jpg)

We now have another dog in our family, Goose, who Olivia and Ben bring home to Summit and to the beach house. When everyone goes to the beach, he sits and waits for their return. This time, the only one napping is me.

---

Nutrition plays a profound role in promoting better sleep quality. Sheri Gaw, a dietitian and owner of Sheri The Plant Strong Dietitian, suggests salmon with brown rice and steamed broccoli for a good night\u2019s rest. \u201cThis is a balanced meal with protein, healthy fat, and complex carbs that promotes blood sugar regulation and a restful night\u2019s sleep,\u201d she explains. Plus, a 2025 review found omega-3 fatty acids, like those found in salmon, to improve sleep quality and quantity. Aim to finish dinner 2 to 3 hours before bed so digestion doesn\u2019t compete with rest. [Dinners for better sleep](https://www.realsimple.com/dinners-for-better-sleep-12286429)

::: link https://www.eatingwell.com/roasted-salmon-broccoli-rice-bowls-11685541 | eatingwell.com
Roasted Salmon & Broccoli Rice Bowls
:::

---

## Yoga Nidra

Yoga nidra, also known as yogic sleep, is a guided lying-down relaxation practice that puts you in a deep, restorative state between waking and sleeping while keeping your mind subtly aware. It helps to calm the nervous system, which leads to less stress and better health. It is a practice for anyone, from children to seniors, and can be as short as 5 minutes or as long as an hour. All the body needs to do is lie down on the floor, or sit in a chair, and it is always guided. Here is a link for yoga nidra practices to explore.

::: link https://yogainternational.com/article/view/5-benefits-of-yoga-nidra/ | yogainternational.com
What Is Yoga Nidra & Its Benefits
:::`,
    signoff: "With peace,\nCynthia",
    date: "December 6, 2026",
    category: "Seasonal",
    image: "/images/journal/sleep-well-mcgee.jpg",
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
