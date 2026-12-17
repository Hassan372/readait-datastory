---
layout: story
---

<section class="chapter" id="intro" markdown="1">

<svg class="chapter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>

<p class="kicker">Introduction</p>

## When one community attacks another

Reddit is made of thousands of communities, the subreddits, and they talk about each other all the time. A post in one subreddit links to another one to share something, to ask a question... or to make fun of it. Sometimes a whole community gets laughed at by another one, and its members don't always like it.

<div class="story-box" markdown="1">
<p class="box-label">The sparks from the title</p>

Between January 2014 and April 2017, r/subredditdrama linked to r/relationships 230 times. 100 of these links were negative: someone in r/subredditdrama pointed at a thread of r/relationships to laugh at it or criticize it. And r/relationships? It never linked back, not even once. (Keep r/relationships in mind, we will meet it again.)

</div>

A hundred sparks and no fire. That surprised us, because our first idea was that conflicts on Reddit spread like fire: one attack is a spark, the target hits back, other communities join in, enemies of the same community become allies, and at some point the fire burns out. And if fires spread, someone has to light them.

### The data

We use the [Reddit Hyperlink Network](https://snap.stanford.edu/data/soc-RedditHyperlinks.html): more than 850,000 links from one subreddit to another, posted between January 2014 and April 2017. Each link comes with a label saying if the post is negative towards the target. We call these negative links **attacks**. The label was not written by hand, it comes from a text classifier, so we keep in mind that it can be wrong.


About 1 link in 10 is an attack, and this share stays very stable over the three years, even though Reddit keeps growing. (All the charts are interactive: move your mouse over them to see the numbers.)

<figure>
  <div class="chart" id="chart-monthly"></div>
  <figcaption>Number of links per month, split into attacks and other links. Move your mouse over a month to see the share of attacks.</figcaption>
</figure>

We also use [subreddit embeddings](https://snap.stanford.edu/data/web-RedditEmbeddings.html), which tell us how similar two communities are: two subreddits are close when the same users post in both.

So if our idea is right, we should see four things: attacks that lead to more attacks, alliances against a common enemy, fires that burn out, and someone who lights them. We check them one by one.

</section>

<div class="divider"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg></div>

<section class="chapter" id="spark" markdown="1">

<div class="chapter-number">01</div>
<svg class="chapter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/></svg>

<p class="kicker">Chapter 1</p>

## The spark: does one attack lead to more?

If conflicts spread like fire, an attack from community A on community B should trigger a reaction: B attacks A back, or other communities pile on B.

The tricky part is that some pairs of communities just link to each other a lot, with or without attacks. So "B attacked A after A attacked B" doesn't mean much on its own. We compare each attack with a normal link that looks the same: a link between communities with the same kind of activity in the 30 days before. Then we look at the week after both.

<div class="guess">
  <p class="box-label">Before you scroll: your guess</p>
  <p>Out of 1,000 attacks, how many do you think get an attack back within a week?</p>
  <div class="guess-row">
    <input type="range" id="guess-slider" min="0" max="300" value="100" aria-label="your guess, out of 1,000 attacks">
    <output id="guess-value">100</output>
  </div>
  <button type="button" id="guess-button">Show the answer</button>
  <p id="guess-result" class="guess-result" hidden></p>
</div>

<div id="rq1-answer" class="answer" markdown="1">

Replies are very rare. Out of 63,228 attacks, only 175 get an attack back within a week (0.28%, so about 3 out of 1,000), against 0.20% after a normal link.

There is a small difference with normal links, and it stays when we change the window (1 or 30 days) or remove the biggest attackers, but it's tiny: for almost every attack, nothing comes back.

<figure>
  <div class="chart short" id="chart-rq1"></div>
  <figcaption>Share of A→B links followed by an attack from B to A within 7 days, for attacks and for comparable normal links.</figcaption>
</figure>

</div>

When there is a reply, a good part of them come in the first day:

<figure>
  <div class="chart short" id="chart-rq1-delays"></div>
  <figcaption>When B attacks A back, how many days after the first link.</figcaption>
</figure>

### Do others join in?

We also counted the attacks that B receives from other communities in the week after. They go up a bit after an attack, but they also go up after a normal link, and the difference between the two is not clear. We don't see a pile-on.

<div class="takeaway" markdown="1">
In most cases the spark doesn't spread: attacks almost never get an answer, and other communities don't join in.
</div>

</section>

<div class="divider"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg></div>

<section class="chapter" id="enemies" markdown="1">

<div class="chapter-number">02</div>
<svg class="chapter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l10 10M14 14l2 4 2-2-4-2M20 4L10 14M10 14l-2 4-2-2 4-2M4 4l3 1M20 4l-3 1"/></svg>

<p class="kicker">Chapter 2</p>

## The enemy of my enemy

"The enemy of my enemy is my friend." If two communities start attacking the same subreddit, maybe they get closer. We checked this in two ways: by following pairs of communities over time, and by looking at triangles.

### Following pairs over time

We took every pair of communities that end up attacking the same target. The common enemy appears on the day the second one attacks it for the first time. We left out the huge targets attacked by more than 50 communities, since almost everybody shares them. That leaves 63,658 pairs, and for each of them we look at the 180 days before and after.


The first surprise came before anything happened: 10.5% of the pairs with a common enemy already linked to each other, against 1.3% for random communities that attack just as much. So they were already close, and they also share more users:

<figure>
  <div class="chart" id="chart-similarity"></div>
  <figcaption>How similar the two communities are (shared users), for pairs with a common enemy and for random partners that attack as much.</figcaption>
</figure>

Then we looked month by month at the share of pairs that link to each other:

<figure>
  <div class="chart" id="chart-months"></div>
  <figcaption>Share of pairs that link at least once, in each 30-day period around the moment the common enemy appears. "Enemy only later" are pairs that will get a common enemy, but not yet.</figcaption>
</figure>

Contact was already going up in the months before the common enemy, peaks right after it, then drops again. It looks like the two communities are caught in the same drama at the same time and mention each other while it lasts. If they had become allies, they would stay close, but they don't. Over the 180 days, their contact grows by about 5%, less than pairs that look like them but don't have the enemy yet (+14%).

And their links don't get friendlier: 18% of the links between them are attacks before, 19% after (if we give each pair the same weight instead of each link, it goes down very slightly, so we would say it stays about the same). Either way, that's twice the average of Reddit: they often attack each other too.

We tried many versions (only small targets, bigger targets, a 90-day window, only "ordinary" communities...). Compared to where they started, pairs with a common enemy always grow less than the others:

<figure>
  <div class="chart" id="chart-checks"></div>
  <figcaption>Growth of contact after the date, for pairs with a common enemy (orange circles) and comparable pairs that only get one later (green squares), in six versions of the analysis.</figcaption>
</figure>

### Looking at triangles

There is a classic theory about this, balance theory: in a triangle of three communities, the enemy of my enemy should be my friend. We looked at 2.4 million triangles, calling two communities enemies if there is at least one attack between them.

At first it looked like the opposite of the theory: A and B are friends in 74% of the triangles where they have a common friend, but only 55% when they have a common enemy. But then we remembered something from [chapter 4](#arsonists): a few communities attack almost everyone. If one of them is in a triangle, all its edges are "enemy" edges, whatever the others do.

So we predicted each pair only from how hostile each of the two communities is in general, and compared:

<figure>
  <div class="chart" id="chart-triangles"></div>
  <figcaption>Share of triangles where A and B are friends: observed, if the enemy edges were put at random, and predicted only from how hostile A and B are in general.</figcaption>
</figure>

The prediction is very close to what we observe. So the shape of the triangle doesn't add anything: the communities are just as hostile as usual.

<div class="takeaway" markdown="1">
We don't find alliances. Communities with a common enemy were already close before, and the common enemy looks more like a shared drama than a friendship.
</div>

</section>

<div class="divider"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg></div>

<section class="chapter" id="burnout" markdown="1">

<div class="chapter-number">03</div>
<svg class="chapter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c1 3 4 5 4 9a4 4 0 0 1-8 0c0-3 2-4 2-7"/><path d="M6 21h12"/></svg>

<p class="kicker">Chapter 3</p>

## Do fires burn out?

Some pairs of communities attack each other again and again. What happens to them after a year? Does the conflict go on, calm down, or do they just stop talking to each other?

<div class="soon">This part is still being written.</div>

</section>

<div class="divider"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg></div>

<section class="chapter" id="arsonists" markdown="1">

<div class="chapter-number">04</div>
<svg class="chapter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L17 7"/><path d="M17 7c0-2 1-4 3-4 0 2-1 4-3 4z"/><circle cx="18.5" cy="4.5" r="0.5"/></svg>

<p class="kicker">Chapter 4</p>

## Who lights the fires?

So far, attacks don't really spread. So where do they come from? We looked at who sends them.

### A few communities attack much more than the rest

For each community we counted its posts and how many of them are attacks, and tested if it attacks more than expected (taking into account that titles are attacks more often than post bodies, and correcting for the thousands of tests). Out of 5,133 communities with enough posts, 311 (6%) attack more than expected.


Remember r/relationships, which never answered r/subredditdrama? It is one of them: 19% of its posts are attacks, mostly towards r/relationship_advice and r/askreddit. It just doesn't fight back against the ones who attack it.

These 311 communities write two thirds of all attack posts, with only a quarter of all posts. A typical community attacks in about 3% of its posts. A random post on Reddit is an attack 9.6% of the time, but only because these few communities post so much.

<figure>
  <div class="chart" id="chart-rates"></div>
  <figcaption>Share of posts that are attacks, for each community (log scale). Orange: the 311 hostile communities.</figcaption>
</figure>

<div class="lookup">
  <p class="box-label">Look up a subreddit</p>
  <p>Is your favourite community one of them? Type its name (without "r/").</p>
  <input type="text" id="lookup-input" list="lookup-names" placeholder="for example: subredditdrama" autocomplete="off">
  <datalist id="lookup-names"></datalist>
  <p class="lookup-try">Try: <a href="#" data-name="subredditdrama">subredditdrama</a> · <a href="#" data-name="relationships">relationships</a> · <a href="#" data-name="askreddit">askreddit</a> · <a href="#" data-name="the_donald">the_donald</a> · <a href="#" data-name="science">science</a></p>
  <div id="lookup-card" class="lookup-card" hidden></div>
  <p class="note">Only the 5,133 communities with at least 20 posts were tested.</p>
</div>

### And they are always the same

If attacks were reactions to what happens at a given moment, the hostile communities would change over time.

But 73% of the communities hostile in 2014-2015 are still hostile in 2016-2017. On the plot, most communities stay close to the diagonal: they attack about as much in both halves of the period.

<figure>
  <div class="chart tall" id="chart-stability"></div>
  <figcaption>Attack rate of each community in the first half of the period against the second half. Move your mouse over a point to see its name.</figcaption>
</figure>

### Who do they attack?

Here are the biggest attacks of the hostile communities. Each line is a pair with many attacks, and the bigger a point, the more attacks the community sends or receives.

<figure>
  <div class="chart network" id="chart-network"></div>
  <figcaption>The pairs with the most attacks sent by hostile communities (the biggest connected group of the 160 largest pairs). Orange: hostile communities, blue: the communities they attack. Move your mouse over a point to see its name, or zoom in with the mouse.</figcaption>
</figure>

A few hubs stand out. r/subredditdrama alone sent 27,635 links between 2014 and 2017, a third of them attacks, towards 1,759 different communities. Around these hubs we find the biggest subreddits of Reddit, like r/askreddit, r/pics or r/videos.

Almost half of all attacks go from these hostile communities to the rest of Reddit. Ordinary communities attack them back much less (9% of their links, against 22% the other way).

<figure>
  <div class="chart" id="chart-flows"></div>
  <figcaption>Where the 82,208 attacks of our data go. Left: who sends them, right: who receives them. Move your mouse over a flow to see how many attacks it carries.</figcaption>
</figure>

The hostile communities also share a lot of users with each other, much more than random communities of the same size.

Many of them are communities whose whole point is to comment on or make fun of other subreddits, like r/subredditdrama or r/circlebroke2. Their "attacks" are partly just their style. But even without the ones with a mocking name, the other 233 still write 28% of the attacks with 12% of the posts.

<figure>
  <div class="chart short" id="chart-shared"></div>
  <figcaption>Average similarity (shared users) between hostile communities, compared with random groups of communities of the same size.</figcaption>
</figure>

### What about events outside Reddit?

Maybe big events light fires too. We chose the 2016 US election before looking at the data, with 21 political subreddits.

<figure>
  <label class="chart-menu">Show: <select id="politics-select"><option value="all">all 21 political subreddits together</option></select></label>
  <div class="chart" id="chart-politics"></div>
  <figcaption>Share of attacks per month, for links involving US political subreddits and for all other links. Pick one subreddit in the menu to see it alone (months with fewer than 20 links are left out).</figcaption>
</figure>

Political links are always more hostile (around 16% against 9%). After the election they get about 2 points more negative, but when we compare with other dates where nothing special happened, 3 of the 18 dates with similar activity and 7 of the 12 dates at the same time of year have a change at least as big:

<figure>
  <div class="chart" id="chart-placebo"></div>
  <figcaption>Change in the share of attacks around the election (orange star) and around other dates where nothing special happened.</figcaption>
</figure>

So the election doesn't stand out. We also saw a peak in January 2015 and thought of the Charlie Hebdo attack, but the subreddits concerned didn't become more hostile either. Part of the peak came from one post cross-posted to many subreddits on the same day.

<div class="takeaway" markdown="1">
Most attacks seem to come from inside Reddit, from a small group of communities that stays the same over time.
</div>

</section>

<div class="divider"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg></div>

<section class="chapter" id="takeaways" markdown="1">

<svg class="chapter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c-4 0-7-3-7-7 0-4 4-6 5-11 2 2 3 4 3 6 1-1 2-2 2-3 2 2 4 5 4 8 0 4-3 7-7 7z"/></svg>

<p class="kicker">Conclusion</p>

## What we learned

We started with the idea that conflicts on Reddit spread like fire. In the end, the data shows something different:

- Attacks rarely spread. An attack almost never gets an attack back (0.28% within a week), and other communities don't clearly pile on.
- No alliances. Communities that attack the same target were already close and already fought each other. The enemy of my enemy is not my friend.
- A few communities send most of the attacks. 6% of the communities write two thirds of the attacks, they stay the same over the years, and outside events like the 2016 election don't change much.

So conflict on Reddit looks less like a wildfire and more like a few communities that are hostile to almost everyone, all the time. The hundred sparks of r/subredditdrama on r/relationships were not the start of a fire: r/subredditdrama sends about 50 attacks a week, so they are about two normal weeks of its activity. For Reddit, it would probably be more useful to look at these few communities than to follow how conflicts spread.

### Limits

The attack label comes from a classifier that reads the text of the post, so communities with a mocking style can look more hostile than they are. A link "from A to B" is a post by some users of A, not the whole community. And replies can happen in comments, without any link, and we can't see those.

</section>

<section class="chapter" id="team" markdown="1">

<p class="kicker">About us</p>

## Team reADAit

We are students at EPFL, and this data story is our project for the [Applied Data Analysis](https://ada.epfl.ch) course (fall 2026).

<div class="team">
  <div class="member"><div class="avatar">H</div><b>Hassan</b></div>
  <div class="member"><div class="avatar">M</div><b>Mara</b></div>
  <div class="member"><div class="avatar">S</div><b>Szabina</b></div>
</div>

All the code, the methods and the details of every number are in our project notebook:

<p class="buttons">
  <a class="button" href="https://github.com/epfl-ada/ada2026-ada-2026-project-group-31">Project repository</a>
  <a class="button" href="https://github.com/epfl-ada/ada2026-ada-2026-project-group-31/blob/main/results.ipynb">Notebook</a>
  <a class="button" href="https://snap.stanford.edu/data/soc-RedditHyperlinks.html">Dataset</a>
</p>

</section>
