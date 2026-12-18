---
layout: story
---

<section class="chapter" id="intro" markdown="1">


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

<details class="filters">
<summary>What we kept and what we left out</summary>
<ul>
<li>Links from January 2014 to April 2017, from post titles and post bodies together. Community names are written in lowercase so that the same subreddit is not counted twice.</li>
<li>Chapter 1: we only keep attacks where we can see the 30 days before and the 7 days after. 63,228 of the 64,366 attacks (98%) found a normal link with the same past activity.</li>
<li>Chapter 2: we leave out targets attacked by more than 50 communities, and pairs where one community did not exist yet in the 180 days before. We also check the limits 10 and 200.</li>
<li>Chapter 3: a conflict starts with 3 attacks in 30 days between two communities (links of a community to itself are left out). We keep the 915 pairs where we can see the 30 days before and the full year after.</li>
<li>Chapter 4: we only test the 5,133 communities with at least 20 posts.</li>
</ul>
</details>

So if our idea is right, we should see four things: attacks that lead to more attacks, alliances against a common enemy, fires that burn out, and someone who lights them. We check them one by one.

</section>


<section class="chapter" id="spark" markdown="1">

<div class="chapter-number">01</div>

<p class="kicker">Chapter 1</p>

## The spark: does one attack lead to more?

If conflicts spread like fire, an attack from community A on community B should trigger a reaction: B attacks A back, or other communities pile on B.

The tricky part is that some pairs of communities just link to each other a lot, with or without attacks. So "B attacked A after A attacked B" doesn't mean much on its own. We compare each attack with a normal link that looks the same: a link between communities with the same kind of activity in the 30 days before. Then we look at the week after both.

<figure class="diagram-fig">
<svg viewBox="0 0 900 250" class="diagram" role="img" aria-label="Each attack A to B is compared with a normal link that had the same activity in the 30 days before. Then we check if B attacks A back in the week after."><defs>
<marker id="arrow-fire" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8590c"/></marker>
<marker id="arrow-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#3b6fd8"/></marker>
</defs><text x="295" y="28" text-anchor="middle" class="d-head">30 days before</text><text x="545" y="28" text-anchor="middle" class="d-head">the start</text><text x="770" y="28" text-anchor="middle" class="d-head">the week after</text><line x1="460" y1="42" x2="460" y2="235" stroke="#d8cdbf" stroke-dasharray="4 4"/><line x1="635" y1="42" x2="635" y2="235" stroke="#d8cdbf" stroke-dasharray="4 4"/><text x="10" y="100" class="d-label">an attack</text><rect x="150" y="77" width="290" height="36" rx="18" fill="#f3ece3"/><text x="295" y="100" text-anchor="middle" class="d-small">activity of the two communities</text><line x1="503" y1="95" x2="585" y2="95" stroke="#e8590c" stroke-width="2.5" marker-end="url(#arrow-fire)"/><text x="545" y="71" text-anchor="middle" class="d-small" fill="#e8590c">attack</text><circle cx="485" cy="95" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="485" y="100" text-anchor="middle" class="d-node">A</text><circle cx="605" cy="95" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="605" y="100" text-anchor="middle" class="d-node">B</text><circle cx="690" cy="95" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="690" y="100" text-anchor="middle" class="d-node">B</text><circle cx="850" cy="95" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="850" y="100" text-anchor="middle" class="d-node">A</text><path d="M708 89 Q770 55 830 89" fill="none" stroke="#e8590c" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#arrow-fire)"/><text x="770" y="125" text-anchor="middle" class="d-small">attack back?</text><text x="10" y="200" class="d-label">its twin</text><rect x="150" y="177" width="290" height="36" rx="18" fill="#f3ece3"/><text x="295" y="200" text-anchor="middle" class="d-small">activity of the two communities</text><line x1="503" y1="195" x2="585" y2="195" stroke="#3b6fd8" stroke-width="2.5" marker-end="url(#arrow-blue)"/><text x="545" y="171" text-anchor="middle" class="d-small" fill="#3b6fd8">normal link</text><circle cx="485" cy="195" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="485" y="200" text-anchor="middle" class="d-node">A′</text><circle cx="605" cy="195" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="605" y="200" text-anchor="middle" class="d-node">B′</text><circle cx="690" cy="195" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="690" y="200" text-anchor="middle" class="d-node">B′</text><circle cx="850" cy="195" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="850" y="200" text-anchor="middle" class="d-node">A′</text><path d="M708 189 Q770 155 830 189" fill="none" stroke="#e8590c" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#arrow-fire)"/><text x="770" y="225" text-anchor="middle" class="d-small">attack back?</text><text x="295" y="150" text-anchor="middle" class="d-note">⇅ same past activity</text></svg>
<figcaption>How we compare: every attack gets a twin, a normal link between communities that were just as active in the 30 days before. Then we look at what happens in the week after each of them.</figcaption>
</figure>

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


<section class="chapter" id="enemies" markdown="1">

<div class="chapter-number">02</div>

<p class="kicker">Chapter 2</p>

## The enemy of my enemy

"The enemy of my enemy is my friend." If two communities start attacking the same subreddit, maybe they get closer. We checked this in two ways: by following pairs of communities over time, and by looking at triangles.

### Following pairs over time

We took every pair of communities that end up attacking the same target. The common enemy appears on the day the second one attacks it for the first time. We left out the huge targets attacked by more than 50 communities, since almost everybody shares them. That leaves 63,658 pairs, and for each of them we look at the 180 days before and after.

<figure class="diagram-fig">
<svg viewBox="0 0 900 230" class="diagram" role="img" aria-label="A attacks T first, later B attacks T too: from that day T is their common enemy. We compare the 180 days before and after."><defs>
<marker id="arrow-fire" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8590c"/></marker>
<marker id="arrow-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#3b6fd8"/></marker>
</defs><line x1="30" y1="150" x2="870" y2="150" stroke="#d8cdbf" stroke-width="2"/><text x="870" y="175" text-anchor="end" class="d-small">time →</text><circle cx="190" cy="150" r="7" fill="#e8590c"/><text x="190" y="120" text-anchor="middle" class="d-label">A attacks T</text><circle cx="450" cy="150" r="10" fill="#e8590c"/><text x="450" y="112" text-anchor="middle" class="d-label">B attacks T too</text><text x="450" y="90" text-anchor="middle" class="d-note" fill="#e8590c">T is now their common enemy</text><line x1="450" y1="128" x2="450" y2="210" stroke="#2b2420" stroke-dasharray="5 4"/><path d="M270 190 L270 198 L444 198 L444 190" fill="none" stroke="#6f655d" stroke-width="1.5"/><text x="357.0" y="218" text-anchor="middle" class="d-small">180 days before</text><path d="M456 190 L456 198 L630 198 L630 190" fill="none" stroke="#6f655d" stroke-width="1.5"/><text x="543.0" y="218" text-anchor="middle" class="d-small">180 days after</text><text x="660" y="40" class="d-small">Do A and B link to each other more?</text><text x="660" y="60" class="d-small">Are their links less hostile?</text></svg>
<figcaption>When does a common enemy appear? On the day the second community attacks the target for the first time.</figcaption>
</figure>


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

<figure class="diagram-fig">
<svg viewBox="0 0 900 270" class="diagram" role="img" aria-label="Three kinds of triangles depending on the edges A-C and B-C: friend and friend, friend and enemy, enemy and enemy. Balance theory predicts that A and B are friends, enemies, and friends."><line x1="70" y1="150" x2="150" y2="40" stroke="#3b6fd8" stroke-width="3"/><line x1="230" y1="150" x2="150" y2="40" stroke="#3b6fd8" stroke-width="3"/><line x1="70" y1="150" x2="230" y2="150" stroke="#d8cdbf" stroke-width="2.5" stroke-dasharray="2 5"/><text x="150" y="145" text-anchor="middle" class="d-head">?</text><circle cx="70" cy="150" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="70" y="155" text-anchor="middle" class="d-node">A</text><circle cx="230" cy="150" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="230" y="155" text-anchor="middle" class="d-node">B</text><circle cx="150" cy="40" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="150" y="45" text-anchor="middle" class="d-node">C</text><text x="150" y="200" text-anchor="middle" class="d-label">friend + friend</text><text x="150" y="222" text-anchor="middle" class="d-small">theory: A and B are friends</text><line x1="370" y1="150" x2="450" y2="40" stroke="#3b6fd8" stroke-width="3"/><line x1="530" y1="150" x2="450" y2="40" stroke="#e8590c" stroke-width="3" stroke-dasharray="8 5"/><line x1="370" y1="150" x2="530" y2="150" stroke="#d8cdbf" stroke-width="2.5" stroke-dasharray="2 5"/><text x="450" y="145" text-anchor="middle" class="d-head">?</text><circle cx="370" cy="150" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="370" y="155" text-anchor="middle" class="d-node">A</text><circle cx="530" cy="150" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="530" y="155" text-anchor="middle" class="d-node">B</text><circle cx="450" cy="40" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="450" y="45" text-anchor="middle" class="d-node">C</text><text x="450" y="200" text-anchor="middle" class="d-label">friend + enemy</text><text x="450" y="222" text-anchor="middle" class="d-small">theory: A and B are enemies</text><line x1="670" y1="150" x2="750" y2="40" stroke="#e8590c" stroke-width="3" stroke-dasharray="8 5"/><line x1="830" y1="150" x2="750" y2="40" stroke="#e8590c" stroke-width="3" stroke-dasharray="8 5"/><line x1="670" y1="150" x2="830" y2="150" stroke="#d8cdbf" stroke-width="2.5" stroke-dasharray="2 5"/><text x="750" y="145" text-anchor="middle" class="d-head">?</text><circle cx="670" cy="150" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="670" y="155" text-anchor="middle" class="d-node">A</text><circle cx="830" cy="150" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="830" y="155" text-anchor="middle" class="d-node">B</text><circle cx="750" cy="40" r="17" fill="#fff" stroke="#2b2420" stroke-width="2"/><text x="750" y="45" text-anchor="middle" class="d-node">C</text><text x="750" y="200" text-anchor="middle" class="d-label">enemy + enemy</text><text x="750" y="222" text-anchor="middle" class="d-small">theory: A and B are friends</text><line x1="260" y1="255" x2="295" y2="255" stroke="#3b6fd8" stroke-width="3"/><text x="302" y="260" class="d-small">friends (they link, no attack)</text><line x1="520" y1="255" x2="555" y2="255" stroke="#e8590c" stroke-width="3" stroke-dasharray="8 5"/><text x="562" y="260" class="d-small">enemies (at least one attack)</text></svg>
<figcaption>The three kinds of triangles, depending on the two other edges, and what balance theory predicts for the edge A–B.</figcaption>
</figure>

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


<section class="chapter" id="burnout" markdown="1">

<div class="chapter-number">03</div>

<p class="kicker">Chapter 3</p>

## Do fires burn out?

Some pairs of communities attack each other again and again. What happens to them after a year? Does the conflict go on, calm down, or do they just stop talking to each other?

A conflict starts, for us, when two communities exchange three attacks in 30 days (in either direction). We take the first time this happens for each pair, and we follow the pair for a whole year after. 915 pairs have a full year of data after their burst.

<figure class="diagram-fig">
<svg viewBox="0 0 900 200" class="diagram" role="img" aria-label="A conflict starts with 3 attacks in 30 days. We follow the pair month by month for one year, and compare the burst with the last 90 days."><line x1="30" y1="110" x2="870" y2="110" stroke="#d8cdbf" stroke-width="2"/><rect x="60" y="92" width="130" height="36" rx="18" fill="#fff1e6" stroke="#e8590c"/><circle cx="90" cy="110" r="6" fill="#e8590c"/><circle cx="125" cy="110" r="6" fill="#e8590c"/><circle cx="160" cy="110" r="6" fill="#e8590c"/><text x="125" y="70" text-anchor="middle" class="d-label">the burst</text><text x="125" y="155" text-anchor="middle" class="d-small">3 attacks in 30 days</text><line x1="210" y1="104" x2="210" y2="116" stroke="#6f655d"/><line x1="265" y1="104" x2="265" y2="116" stroke="#6f655d"/><line x1="320" y1="104" x2="320" y2="116" stroke="#6f655d"/><line x1="375" y1="104" x2="375" y2="116" stroke="#6f655d"/><line x1="430" y1="104" x2="430" y2="116" stroke="#6f655d"/><line x1="485" y1="104" x2="485" y2="116" stroke="#6f655d"/><line x1="540" y1="104" x2="540" y2="116" stroke="#6f655d"/><line x1="595" y1="104" x2="595" y2="116" stroke="#6f655d"/><line x1="650" y1="104" x2="650" y2="116" stroke="#6f655d"/><line x1="705" y1="104" x2="705" y2="116" stroke="#6f655d"/><line x1="760" y1="104" x2="760" y2="116" stroke="#6f655d"/><line x1="815" y1="104" x2="815" y2="116" stroke="#6f655d"/><text x="450" y="70" text-anchor="middle" class="d-label">we follow the pair for one year, month by month</text><path d="M705 140 L705 148 L860 148 L860 140" fill="none" stroke="#6f655d" stroke-width="1.5"/><text x="782" y="170" text-anchor="middle" class="d-small">the last 90 days:</text><text x="782" y="188" text-anchor="middle" class="d-small">calmer, still hostile, or silent?</text></svg>
<figcaption>How we follow a conflict: it starts with a burst of attacks, then we look at every month of the year after, and compare the burst with the last 90 days.</figcaption>
</figure>

Right after the burst, most pairs keep talking: 760 of the 915 still link to each other the month after, and 595 still do a year later. But the tone changes fast. During the burst, 65% of their links are attacks. The month after, only 28%, and it keeps going down slowly to 24% at the end of the year.

<figure>
  <div class="chart tall" id="chart-burnout-months"></div>
  <figcaption>Top: share of the links that are attacks, for the pairs that link that month (month 0 is the burst). Bottom: how many of the 915 pairs still link to each other.</figcaption>
</figure>

Part of this big drop is not surprising: we picked each pair exactly at its most hostile moment, so it has to calm down a bit afterwards. So we also look at each pair one by one, and compare its burst with the last 90 days of the year:

<figure>
  <div class="chart mini" id="chart-burnout-outcomes"></div>
  <figcaption>What the 915 pairs look like in the last 90 days of the year after their burst. "Cooling": at least three links and at most half of the burst's share of attacks.</figcaption>
</figure>

Only 23% of the pairs keep more than half of their hostility. 41% cool down while still talking to each other. 21% don't link at all anymore in the last 90 days, and 15% only once or twice. So it looks like most fires burn out.

<div class="story-box" markdown="1">
<p class="box-label">A fire that went out?</p>

In February 2014, r/bitcoin and r/dogecoin had their burst: 12 links in 30 days, a quarter of them attacks. A year later they were still talking a lot, 27 links in the last 90 days, but only one of them was an attack. Not every rivalry calms down: r/btc and r/buttcoin kept the same share of attacks (37.5%) a year after their burst.
</div>

<figure>
  <div class="chart tall" id="chart-burnout-pairs"></div>
  <figcaption>Each point is a pair with at least three links in the last 90 days: share of attacks during the burst against at the end of the year. Points below the dashed line cooled down. Move your mouse over a point to see the two communities.</figcaption>
</figure>

### Or were they never really fires?

But we were suspicious, for the same reason as above: we caught each pair at its most hostile moment, so it would look calmer later even if nothing changed. To check this, we kept all the links of each pair, with their dates, but shuffled which ones are attacks. Then we looked for the bursts again and measured the cooling the same way. We did this 500 times.

<figure>
  <div class="chart mini" id="chart-burnout-shuffle"></div>
  <figcaption>Share of the pairs that cool down: in the real data, and when the attacks are shuffled at random between the links (500 times, the bar shows the middle 95%).</figcaption>
</figure>

With the attacks put at random, 62% of the pairs "cool down" on average, against 64% in the real data, and 74 of the 500 shuffles cool down at least as much. So almost all of the cooling is what we would see anyway after picking the most hostile moment of a pair.

We also looked for what makes the 211 hostile pairs different from the 377 that cool down: how many links they had during the burst, whether the attacks went both ways, and how many users they share. Nothing separates them clearly.

<div class="takeaway" markdown="1">
Most bursts of attacks fade within a year, but about as much as random clusters of attacks would. A burst looks less like a fire that burns out, and more like a few attacks that happened to come close together.
</div>

</section>


<section class="chapter" id="arsonists" markdown="1">

<div class="chapter-number">04</div>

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


<section class="chapter" id="takeaways" markdown="1">


<p class="kicker">Conclusion</p>

## What we learned

We started with a simple picture: conflicts on Reddit spread like fire. One attack is a spark, the target hits back, others join in, enemies of the same community become allies, and at some point the fire burns out. We tested each part of this picture with three years of links between subreddits. Almost none of it held.

<div class="recap" markdown="0">
<table>
<thead><tr><th></th><th>If it were a wildfire…</th><th>What we found</th></tr></thead>
<tbody>
<tr><td><b>1. The spark</b></td><td>an attack would lead to more attacks</td><td>Only 0.28% of attacks get one back within a week, barely more than after a normal link (0.20%).</td></tr>
<tr><td><b>2. The enemy of my enemy</b></td><td>a common enemy would bring communities together</td><td>The pairs were already close before, grow closer less than similar pairs, and keep attacking each other.</td></tr>
<tr><td><b>3. Do fires burn out?</b></td><td>conflicts would flare up, then die down</td><td>Most bursts fade (64%), but almost as many would fade if the attacks were random (62%).</td></tr>
<tr><td><b>4. Who lights the fires?</b></td><td>fires would start everywhere, after big events</td><td>6% of the communities write two thirds of the attacks, year after year. The 2016 election doesn't stand out.</td></tr>
</tbody>
</table>
</div>

### The bigger picture

Attacks on Reddit don't spread like a fire. They are a background noise made, again and again, by a small group of communities, some of which exist precisely to comment on the rest of Reddit. The hundred sparks of r/subredditdrama on r/relationships from the title sum it up: they were not the start of a fire, just about two normal weeks of r/subredditdrama, and like almost every target, r/relationships never answered.

### What this means for Reddit

If we were moderators, here is what we would take from this:

1. **Don't panic about one attack.** Almost nothing comes back after it (about 3 times out of 1,000), so an isolated negative link is not the start of a fire.
2. **Watch the few, not the many.** 6% of the communities write two thirds of the attacks, and they stay the same over the years, so they are easy to find (the look-up box above shows how).
3. **Don't count on a common enemy to calm things down.** Communities that share an enemy were already close, and they keep attacking each other.
4. **Don't over-read a burst.** A few attacks close together usually fade by themselves, about as much as a random cluster would.

### Limits

The attack label comes from a classifier, so a mocking style can look like an attack, and we only see links between subreddits, not the replies in comments. All the details, the methods and the checks are in our notebook.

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
