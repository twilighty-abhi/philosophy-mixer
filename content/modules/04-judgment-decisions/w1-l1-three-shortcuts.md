---
title: "Three shortcuts: representativeness, availability, anchoring"
minutes: 35
summary: How the mind answers hard questions about likelihood by quietly swapping in easier ones, why those shortcuts usually work, and what the replication evidence says about the best known of them, anchoring.
---

A wheel of fortune is spun in front of a group of people. It stops on a number. Then they are asked to estimate the percentage of African countries in the United Nations.

Everyone can see that the wheel is random. It has nothing to do with Africa or the United Nations. Before reading on, try it yourself.

```viz
anchoring-wheel-demo
```

```check
{"id": "hook", "q": "In the original study, one group saw the wheel stop on 10 and another saw it stop on 65. What happened to their estimates?", "options": ["Both groups gave about the same estimate, because the wheel was obviously random", "The group that saw 65 gave clearly higher estimates", "The group that saw 65 gave lower estimates, to correct for the high number"], "answer": 1, "explain": "The median estimate was 25 for the group that saw 10 and 45 for the group that saw 65. A number everyone knew was meaningless still pulled their answers towards it."}
```

That result comes from a 1974 paper by the psychologists Tversky and Kahneman, and it is one of the founding observations of a whole field. This lesson explains what they thought was going on.

## Judging when you cannot know

Most of your life runs on guesses. How likely is it that this job will work out? How common are burglaries round here? Is this stranger trustworthy? Psychologists call this **judgment under uncertainty**: estimating a probability, a quantity or a category when you do not have all the facts.

Tversky and Kahneman's big idea was that people rarely answer such questions directly. Instead they use a **heuristic**, a mental rule of thumb that swaps the hard question for an easier one. "How likely is it?" quietly becomes "How similar is it?" or "How easily can I think of examples?"

The swap usually happens without you noticing. You feel that you have answered the original question.

## Shortcut one: representativeness

**Representativeness** means judging how likely something is to belong to a category by how much it resembles a typical member of that category.

Here is the classic example. Steve is shy and tidy. Is he more likely to be a librarian or a farmer? Most people say librarian, because Steve sounds like the picture they have of a librarian.

What that answer ignores is how many of each there are. There are far more farmers than librarians, so even if shy, tidy people are more common among librarians, a randomly chosen shy, tidy man could still easily be a farmer. That background count is called the **base rate**, and lesson w1-l2 is largely about how people neglect it.

Representativeness also leads people to expect small samples to look like the whole population they came from. You will meet that idea again in week 5, when the course turns to streaks and randomness.

## Shortcut two: availability

**Availability** means judging how common or likely something is by how easily examples come to mind.

In a 1973 study, Tversky and Kahneman asked people whether letters such as K appear more often as the first letter of English words or as the third. Most said first. In fact K is more common in third position. The explanation is that words *starting* with K are much easier to call up from memory than words with K in third place, and people read that ease as frequency.

```study
{"who": "Tversky and Kahneman", "year": "1973", "title": "Availability: a heuristic for judging frequency and probability. Cognitive Psychology", "method": "Several questionnaire studies. In the best known, people judged whether letters such as K appear more often first or third in English words.", "sample": "Groups of students; the brief gives no single sample size.", "result": "Most people said first, although third position is more common. Words that begin with a letter are easier to retrieve, and people treated that ease as a sign of frequency.", "status": "mixed", "statusNote": "Later work supports the idea that ease of recall feeds judgments (Schwarz and colleagues 1991), but the effect depends on whether people treat the ease as informative. No large preregistered replication was found.", "href": "https://doi.org/10.1016/0010-0285(73)90033-9"}
```

A plane crash is an everyday case. Crashes are vivid and heavily reported, so examples come to mind easily, and flying can feel more dangerous than it is.

But notice why the shortcut survives at all. Most of the time, things you can easily recall really are common. You remember lots of rainy days because there are lots of rainy days. Ease of recall is a decent clue to frequency. It fails when something other than frequency, such as drama or news coverage, decides what sticks in memory.

```myth
Myth: The availability heuristic means vivid things are always overestimated.
Fact: Ease of recall is often a genuinely useful clue. The effect also changes when people have a reason to distrust the ease, for example when they think it comes from something other than how common the thing is.
```

```check
{"id": "availability", "q": "After a week of news stories about shark attacks, a friend says swimming in the sea now feels much riskier. Which shortcut is most likely at work?", "options": ["Anchoring", "Representativeness", "Availability"], "answer": 2, "explain": "Availability. The stories make examples easy to bring to mind, and that ease is read as frequency. Nothing about the actual rate of attacks has to have changed."}
```

## Shortcut three: anchoring and adjustment

**Anchoring** means that an estimate is pulled towards a starting number, even one that has nothing to do with the question. Tversky and Kahneman described it as starting from a value and **adjusting** away from it, usually not far enough.

The wheel of fortune is the famous demonstration. The medians were 25 for the group shown 10 and 45 for the group shown 65. Offering people money for accuracy did not reduce the effect.

```study
{"who": "Tversky and Kahneman", "year": "1974", "title": "Judgment under uncertainty: heuristics and biases. Science, 185(4157)", "method": "A review paper setting out the three heuristics, illustrated with small questionnaire and classroom studies, including a wheel rigged to stop on 10 or 65 before people estimated the percentage of African countries in the United Nations.", "sample": "Several small studies; as a programme statement it has no single sample size.", "result": "Median estimates were 25 for the group shown 10 and 45 for the group shown 65. Payoffs for accuracy did not reduce the effect.", "status": "replicated", "statusNote": "Many Labs 1 found all four numeric anchoring tasks replicated, with 100% of samples significant (6,344 people in 36 samples) and effects larger than originally reported. This covers numeric anchoring only, not the paper's other heuristics.", "href": "https://doi.org/10.1126/science.185.4157.1124"}
```

Later work added two refinements.

First, a study by Wilson and colleagues (1996) found that even plainly arbitrary numbers influenced later estimates, and that warning people about the effect did not get rid of it.

Second, Epley and Gilovich (2006) argued that anchoring may work in two different ways. When you come up with the starting number yourself, you do adjust, but you stop as soon as you reach a value that seems plausible, which is too early. They found people were less likely to stop early when given incentives or a warning. When someone else hands you the anchor, a different process may be at work: the number makes information that fits it easier to think of.

To measure the effect, Jacowitz and Kahneman (1995) proposed an **anchoring index**: how far estimates move, compared with the spread of estimates people give when no anchor is shown.

## Does anchoring replicate?

Many classic findings in psychology have shrunk or vanished when tested again in large, careful studies. Anchoring is one of the clearest survivors.

```study
{"who": "Klein and colleagues (Many Labs 1)", "year": "2014", "title": "Investigating variation in replicability: a 'Many Labs' replication project. Social Psychology", "method": "The same set of 13 classic effects was rerun in labs around the world. Four were anchoring questions: people were randomly given a high or low anchor before estimating a quantity.", "sample": "36 samples, 6,344 participants across all 13 effects.", "result": "All four anchoring items replicated in every sample. The weighted effect sizes were larger than the original estimate.", "status": "replicated", "statusNote": "Yes, for explicit numeric anchors. The replication used a different design (between groups, not test and retest), so the effect sizes are not strictly comparable with the original.", "href": "https://doi.org/10.1027/1864-9335/a000178"}
```

The size of an effect is often reported as **Cohen's d**: the difference between two groups, measured in units of how spread out people's answers are. The bigger the d, the less the two groups' answers overlap. Here are the Many Labs 1 results.

```viz bars
{"title": "Anchoring in Many Labs 1: effect size (Cohen's d) for each question", "series": ["Replication (weighted d)", "Original (pooled d)"], "groups": [{"label": "Babies born", "values": [2.42, 0.93]}, {"label": "Mount Everest", "values": [2.23, 0.93]}, {"label": "Chicago population", "values": [1.79, 0.93]}, {"label": "Distance to New York", "values": [1.17, 0.93]}], "unit": "", "max": 4, "caption": "Each replication value is far above the pooled original of 0.93. The original used a different design, so treat this as \"at least as strong\", not as an exact comparison."}
```

There is an important limit. Many Labs 2 tested a subtler kind of anchor: a number that just happens to be in the surroundings, not one you are asked to compare against. In the original study (Critcher and Gilovich 2008), people estimated something about a phone called the P97 or the P17. That effect did not survive.

```study
{"who": "Klein and colleagues (Many Labs 2)", "year": "2018", "title": "Many Labs 2: investigating variation in replicability across samples and settings. Advances in Methods and Practices in Psychological Science", "method": "Preregistered replications of 28 findings. One was an incidental anchor: a number in a product name (P97 versus P17) rather than an explicit comparison question.", "sample": "125 samples, 15,305 participants overall; 6,826 for the incidental anchor.", "result": "The original incidental-anchor study (207 people) found d = 0.30. The replication found d = 0.04, 95% confidence interval -0.01 to 0.09: close to nothing.", "status": "failed", "statusNote": "The incidental anchor did not replicate. The explicit numeric anchors from Many Labs 1 did, so the strong evidence applies to anchors you are asked to compare against.", "href": "https://doi.org/10.1177/2515245918810225"}
```

```myth
Myth: Anchoring only works on gullible people, or when the anchor is a sensible number.
Fact: It appears even with obviously random anchors, warnings do not remove it, and experts show it too. What has not held up is the claim that stray numbers in the environment bias you when nobody asks you to compare against them.
```

## Why a good shortcut makes predictable mistakes

It is tempting to read all this as a list of human stupidities. That is not the claim.

Heuristics are fast, cheap and usually decent. Similarity, ease of recall and a starting number are often real clues to the answer. The problem is that each shortcut relies on one particular cue. When that cue stops tracking the truth, the error is not random. It pushes in the same direction every time. Psychologists call that kind of error **systematic**, and a systematic error is what they mean by a **bias**.

That is why the shortcuts are useful to know about. A random error cannot be predicted. A systematic one can, and so you can sometimes catch it: when a number has been put in front of you before you estimate, when a vivid story is doing the work of a statistic, or when a description fits a stereotype so well that you forget to ask how common the category is.

```myth
Myth: Heuristics are just errors in thinking.
Fact: They are usually good enough. The research claim is narrower: when they go wrong, they go wrong in patterned, predictable ways.
```

```note What researchers still argue about
**What anchoring really is.** Insufficient adjustment, making anchor-consistent information easier to think of, and simple priming by a number have all been proposed. A review by Furnham and Boo (2011) treats anchoring as a family of mechanisms, not one process.

**Whether the labels explain anything.** Critics led by Gigerenzer argued that "representativeness" and "availability" are too vague to predict behaviour in advance. Lesson w1-l3 covers this critique.

**Lab versus life.** Whether availability effects on questionnaires carry over to how people perceive real risks is still debated.

**Stray numbers.** The one large test of incidental anchors found no effect, so the claim that numbers in your surroundings quietly bias you is, for now, unsupported.
```
