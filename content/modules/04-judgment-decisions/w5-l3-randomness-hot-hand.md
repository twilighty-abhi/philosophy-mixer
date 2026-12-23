---
title: "Randomness: the gambler's fallacy and the hot hand"
minutes: 40
summary: Why real randomness looks streakier than people expect, why tails is never "due", and how a famous finding that the basketball hot hand is an illusion was itself overturned by a subtle statistical trap.
---

A fair coin lands heads five times in a row. Is tails now due?

Now a different scene. A basketball player has hit five shots in a row. Is she "hot", more likely than usual to hit the next one?

Most people's gut says yes to both. For decades, psychologists said both feelings were illusions. As you will see, they were right about one of them, and may have been wrong about the other.

```check
{"id": "hook", "q": "A fair coin has just landed heads five times in a row. What is the chance that the next flip is tails?", "options": ["More than 50%, because tails is due", "Exactly 50%", "Less than 50%, because the coin is on a heads streak"], "answer": 1, "explain": "Exactly 50%. A fair coin has no memory. Each flip is independent of the ones before it, so a streak does not make the opposite outcome more likely, or less."}
```

## Randomness is streakier than it looks

Here is a fact that surprises almost everyone: real random sequences contain long runs. If you flip a coin 40 times, a run of four or five heads or tails in a row is entirely normal.

When people try to make up a random sequence, they do something different. They switch from heads to tails too often, and they avoid long runs, because long runs do not "look random". Try it yourself below. Type 40 flips that look random to you, then compare them with a real random sequence.

```viz
coin-streak-generator
```

If your sequence switched more often than about half the time, you did what most people do. Your idea of randomness is too tidy.

## The gambler's fallacy

The **gambler's fallacy** is the belief that after a streak, the opposite outcome is due: as if chance keeps a running total and balances itself out in the short run. After five heads, people feel that tails must be coming.

It is wrong for a simple reason. Each flip of a fair coin is **independent**: it is not affected by what came before. The chance of tails stays at 50%, every time.

But surely things even out in the long run? They do, in a sense, and seeing how is the cure for the fallacy. Suppose your first 5 flips are all heads, and you then flip 995 more. On average, those 995 will be about half heads, roughly 497 or 498. Your total is then about 502 or 503 heads out of 1,000: very close to 50%. The early streak has not been cancelled by a run of tails. It has been diluted until it no longer shows. Coins do not correct the past; they just keep adding new flips until the past stops mattering.

```myth
Myth: Chance evens things out, so after a run of heads, tails has to catch up.
Fact: Over a very large number of flips, the share of heads does get close to 50%. But that happens because the early streak gets swamped by many later flips, not because later flips push the other way.
```

## The law of small numbers

Tversky and Kahneman gave the underlying mistake a name in 1971: belief in the **law of small numbers**. The joke in the name is that there is a real law of large numbers, which says that large samples tend to resemble the population they come from. The mistaken belief is that small samples should resemble it too.

Five flips are a tiny sample. Expecting them to come out close to half heads and half tails is expecting a small sample to behave like a large one. This is the representativeness heuristic from week 1: we expect a sample to look like what produced it.

The 1971 paper is famous for showing that even trained researchers held this belief. That description could not be checked against the paper for this course, so treat the details as the usual summary rather than a confirmed finding.

The mistake is not confined to laboratory questionnaires.

```study
{"who": "Chen, Moskowitz and Shue", "year": "2016", "title": "Decision making under the gambler's fallacy: evidence from asylum judges, loan officers, and baseball umpires. Quarterly Journal of Economics", "method": "An analysis of real decisions: asylum court rulings, reviews of loan applications and baseball umpires' calls. The question was whether each decision depended on the previous one, when it should depend only on the case.", "sample": "Large sets of field records from three professions.", "result": "Decision makers were slightly more likely to decide against the pattern of their previous decisions, in ways unrelated to the merits of the cases. This fits the gambler's fallacy. The effect was stronger among more moderate and less experienced decision makers.", "status": "not-tested", "statusNote": "No independent re-analysis was found.", "href": "https://doi.org/10.1093/qje/qjw017"}
```

An asylum judge who has granted several cases in a row may, without realising it, feel that the next one "should" be a refusal.

## The hot hand

The **hot hand** is the opposite expectation: the belief that a player who has just scored is more likely to score again. Where the gambler's fallacy expects a reversal, the hot hand expects a continuation.

In 1985, Gilovich, Vallone and Tversky tested it.

```study
{"who": "Gilovich, Vallone and Tversky", "year": "1985", "title": "The hot hand in basketball: on the misperception of random sequences. Cognitive Psychology", "method": "They analysed shot records from a professional team, free-throw records, and a controlled shooting experiment with university players. They also surveyed fans.", "sample": "The controlled experiment used 26 Cornell players, 14 men and 12 women.", "result": "They found no evidence that a hit made the next hit more likely. In the shooting experiment, players hit .49 after three hits and .45 after three misses. They concluded the hot hand was a cognitive illusion, the mirror image of the gambler's fallacy.", "status": "disputed", "statusNote": "In 2018 Miller and Sanjurjo showed that the method used was biased against finding a hot hand. Corrected, the same data point the other way.", "href": "https://doi.org/10.1016/0010-0285(85)90010-6"}
```

For more than thirty years this result was widely taught as a lesson about the mind: people see streaks in pure noise, even players and fans who know the game well.

## The trap inside the method

In 2018, Miller and Sanjurjo found a problem. It is subtle, so take it slowly.

Imagine you flip a fair coin four times. Look at every flip that comes straight after a head, and work out what share of those flips were heads. Do this for many sets of four flips and average the shares. What would you expect? Almost everyone says 50%.

The answer is 17/42, about 40.5%. For three flips it is 5/12, about 41.7%. Check it below: every possible sequence is listed, so you can see where the number comes from.

```viz
hot-hand-streak-bias
```

Why does it happen, if every flip is independent? Look at the list. Sequences with many heads have many flips after a head, and in those, a single tail barely dents the share. Sequences with few heads have only one or two flips after a head, so a single tail drags the share right down. When you average one share per sequence, each sequence counts equally, and the sequences where a head was followed by a tail pull the average below 50%. Also notice that a head in the last position has no flip after it, so it never gets a chance to be followed by another head.

```check
{"id": "bias", "q": "A shooter with no hot hand at all takes short sets of shots. Using the 1985 method, what would you expect their hit rate after a hit to look like?", "options": ["Exactly their normal hit rate", "Somewhat below their normal hit rate", "Somewhat above their normal hit rate"], "answer": 1, "explain": "Below. The same selection bias that gives 40.5% for coins applies. So a player whose hit rate after a hit equals their normal rate is actually doing better than a no-hot-hand player would, which is evidence for a small hot hand."}
```

This changes the meaning of the 1985 data. If a player with no hot hand should show a lower hit rate after a hit, then finding the same rate after a hit is not evidence of no effect. It is evidence of a small hot hand.

```study
{"who": "Miller and Sanjurjo", "year": "2018", "title": "Surprised by the hot hand fallacy? A truth in the law of small numbers. Econometrica", "method": "They proved mathematically that the standard measure of streakiness is biased in finite sequences, then re-analysed the 1985 controlled shooting data with a correction, and ran a new controlled shooting study of their own.", "sample": "The 1985 shooting data, plus their own study of 8 shooters taking more than 900 shots.", "result": "In the 1985 data, the average difference in hit rate after streaks of hits compared with streaks of misses rose from about +3 to +13 percentage points after correction (standard error 4.7), and 19 of 25 players showed a positive difference. In their own study, the corrected difference was about +4 points.", "status": "replicated", "statusNote": "The mathematical bias is accepted. How large real hot hands are, and in which settings, is still disputed.", "href": "https://doi.org/10.3982/ECTA14943"}
```

```viz bars
{"title": "Hot hand: extra hit rate after streaks of hits compared with streaks of misses, in percentage points (Miller and Sanjurjo 2018)", "series": ["Difference in percentage points"], "groups": [{"label": "1985 data, original", "values": [3]}, {"label": "1985 data, corrected", "values": [13]}, {"label": "New study, corrected", "values": [4]}], "unit": "", "max": 20, "caption": "The same 1985 shooting data give about +3 points as originally measured and +13 once the bias is corrected. Miller and Sanjurjo's own new study found a smaller corrected effect, about +4. A real but modest and uncertain effect."}
```

```myth
Myth: The hot hand has been disproved.
Fact: The famous disproof contained a statistical bias. Once that is corrected, the evidence suggests a small real hot hand in at least some settings, though its size is uncertain.
```

```myth
Myth: The hot hand and the gambler's fallacy are the same mistake.
Fact: They are opposite expectations: one expects a streak to continue, the other expects it to reverse. Both can occur, sometimes in the same person.
```

## The current best conclusion

Put it together carefully.

- The gambler's fallacy is a real error. Independent events like coin flips have no memory.
- People do see more pattern in randomness than is there, and their own made-up sequences are too tidy.
- But in basketball shooting, the claim that the hot hand is pure illusion no longer stands. The best current reading is that a small hot hand exists in at least some settings. Its size, and whether it holds across sports and situations, is still argued over. Some real-world data, such as free throws, give weaker evidence.

There is also a larger lesson. A finding that "people are wrong" was published by leading researchers, taught for decades, and was itself built on a statistical mistake that almost everyone would make. Claims about bias need checking too.

```note What researchers still argue about
**How big is the hot hand, and where?** Estimates differ between controlled shooting, game data and other sports. Where it exists, it might come from confidence, physical rhythm or changes in how opponents defend.

**Were the fans right?** Fans in 1985 believed in the hot hand. If a small hot hand is real, they were right in direction, but they may still overestimate how big it is or misjudge who is hot.

**One mistake or two?** Do the gambler's fallacy and belief in the hot hand both come from one mistaken picture of how chance works, applied differently to coins and to people?
```
