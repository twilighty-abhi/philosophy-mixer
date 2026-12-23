---
title: Social proof, authority, liking and scarcity
minutes: 40
summary: The remaining principles, each with its best and its weakest evidence. Some of the most famous results here, including the hotel towel study, are shakier than popular books suggest.
---

You check into a hotel. On the bathroom rail is a small card asking you to reuse your towel. One version says "Help save the environment." Another says "Most guests who stay here reuse their towels."

The two cards ask for the same thing. They differ only in their reason: one appeals to a cause, the other to what other people do.

```check
{"id": "hook", "q": "In the original hotel field experiment, which card led to more towel reuse?", "options": ["\"Help save the environment\"", "\"Most guests reuse their towels\"", "They did equally well"], "answer": 1, "explain": "In the original study the card about other guests won: 44.1% reuse against 35.1% for the standard environmental card. But keep reading. When the study was repeated in Germany, the advantage did not appear."}
```

This lesson covers four principles: social proof, authority, liking and scarcity. For each you get the mechanism, the real evidence, how to spot it and how to step back from it.

## Social proof: how it works

When you are unsure what to do, you look at what others do. That is **social proof**. It is usually a sensible shortcut: if a restaurant is packed, the food is probably decent.

Researchers split it into two kinds of message:

- A **descriptive norm** says what most people *do*: "most guests reuse their towels".
- An **injunctive norm** says what most people *approve of*: "most guests think reusing towels is the right thing to do".

Cialdini and colleagues argued in 1990 that these are different, and that people follow whichever norm is made noticeable at the moment. Their **focus theory of normative conduct** came from littering experiments in five natural settings. It has a sharp consequence: a message like "so many people litter here" makes the bad behaviour the norm, and can backfire.

## The towel study, and its repeat

```study
{"who": "Goldstein, Cialdini and Griskevicius", "year": "2008", "title": "A room with a viewpoint: Using social norms to motivate environmental conservation in hotels. Journal of Consumer Research", "method": "Two field experiments in a hotel. Rooms received different towel-reuse cards, and staff recorded whether guests reused towels.", "sample": "Hotel guests; the original sample sizes could not be confirmed.", "result": "Experiment 1: the descriptive-norm card led to 44.1% reuse against 35.1% for the standard environmental card. Experiment 2: a norm about guests in the same room reached 49.3%, other norm messages combined 42.8%, and the standard message 37.2%.", "status": "mixed", "statusNote": "A direct replication in two German hotels (Bohner and Schlüter 2014, 724 and 204 observations) found norm messages no better than the standard message.", "href": "https://doi.org/10.1086/586910"}
```

Switch between the original experiments and the repeat.

```viz
social-norms-towel-reuse
```

This is the pattern you will see again and again in this module: a clean, memorable field result, repeated in popular books, and a later careful repeat that does not find it. It does not prove social proof is fake. It does mean that the specific claim "room-specific norms work best" is not secure.

## Energy bills and the boomerang

A second famous study tested what happens when you tell people how they compare with their neighbours.

```study
{"who": "Schultz, Nolan, Cialdini, Goldstein and Griskevicius", "year": "2007", "title": "The constructive, destructive, and reconstructive power of social norms. Psychological Science", "method": "Households received feedback comparing their energy use with the neighbourhood average. Some households also received a smiley face signalling approval.", "sample": "Nearly 300 households in San Marcos, California, according to the press release; the exact number was not confirmed.", "result": "Above-average users cut their use. Below-average users increased it, a boomerang effect. Adding the smiley face, a sign of approval, removed the boomerang.", "status": "mixed", "statusNote": "Partly replicated. At much larger scale, Allcott (2011) confirmed that neighbour comparisons cut energy use, but found no large boomerang among low users.", "href": "https://doi.org/10.1111/j.1467-9280.2007.01917.x"}
```

The boomerang shows why the descriptive and injunctive split matters. For someone already using little, "your neighbours use more" is an invitation to relax. The smiley adds "and that is good", which keeps them where they are.

What happened at scale? Allcott (2011) studied home energy reports covering 600,000 households.

```viz bars
{"title": "Cut in energy use from neighbour-comparison reports (Allcott 2011)", "series": ["Reduction in energy use"], "groups": [{"label": "Average household", "values": [2.0]}, {"label": "Highest-use tenth", "values": [6.3]}, {"label": "Lowest-use tenth", "values": [0.3]}], "max": 8, "caption": "Across 600,000 households the average cut was about 2.0%. Heavy users cut the most. The lightest users still cut a little, so no large boomerang appeared in this data."}
```

A 2% cut is real and, over hundreds of thousands of homes, worthwhile. It is also much smaller than the vivid lab and field demonstrations might lead you to expect. For comparison, a later meta-analysis of nudges (week 4) puts the average effect of "social reference" nudges at d = 0.36, a moderate effect.

Social proof also varies across cultures and eras. A meta-analysis of 133 conformity studies from 17 countries (Bond and Smith 1996) found conformity had declined in US studies since the 1950s and was higher in more collectivist countries.

**How to recognise it.** "Best-seller", "most popular", "trending", "people like you chose", counts of other buyers.

**How to resist it.** Ask two questions: are those people like me in the way that matters here, and can the claim be checked? A number with no source is a sales line, not data.

```myth
Myth: Social proof just means people follow the herd.
Fact: It depends on which norm a message makes noticeable. Advertising how common a bad behaviour is can make it more common.
```

## Authority: how it works

People defer to credible experts and to the symbols of expertise: titles, uniforms, white coats, official logos. The rule "experts usually know best" is often right, which is why it can be borrowed by people who are not experts at all.

The study most often cited here is Milgram's obedience research (1963), covered in detail in module 7. It is usually told as proof that people obey authority blindly.

The evidence is more complicated. Later work (module 7) suggests people obeyed when they identified with the experimenter's scientific goal, not simply because they were given orders. So "authority" in Milgram is tangled up with shared purpose and identity. It is not a clean demonstration of a single principle.

```myth
Myth: Milgram proved that people obey authority blindly.
Fact: Reanalyses suggest identification with the study's scientific goals mattered a great deal. The interpretation is still disputed (module 7).
```

**How to recognise it.** Credentials that are not about the question at hand, costumes and props, vague phrases such as "studies show" or "clinically inspired" with no named study.

**How to resist it.** Ask: is this person an expert in this exact question? What is the actual evidence, and could I find it?

## Liking: how it works

You say yes more often to people you like. Similarity, compliments, familiarity and attractiveness all raise liking. Similarity can work even when it is pure coincidence.

```study
{"who": "Burger, Messian, Patel, del Prado and Anderson", "year": "2004", "title": "What a coincidence! The effects of incidental similarity on compliance. Personality and Social Psychology Bulletin", "method": "Four studies. Undergraduates were led to believe they shared a birthday, a first name or similar fingerprints with a person who then made a request.", "sample": "Undergraduates; sample sizes were not available for this lesson.", "result": "People complied more when they shared the trivial feature. The effect disappeared when the similarity was described as common, or belonged to someone other than the person asking.", "status": "not-tested", "statusNote": "No independent preregistered replication was found.", "href": "https://doi.org/10.1177/0146167203258838"}
```

The conditions are useful. The coincidence had to feel special and had to belong to the person asking.

**How to recognise it.** Sudden warmth, compliments or "we have so much in common" moments right before a request, especially from someone you have just met.

**How to resist it.** Separate the person from the offer. Ask how the offer would look from someone you felt neutral about.

```check
{"id": "liking", "q": "In Burger and colleagues' studies, when did sharing a birthday with the requester stop increasing compliance?", "options": ["When the requester was unattractive", "When the similarity was described as common", "When the request was for money"], "answer": 1, "explain": "Compliance went up only when the coincidence seemed special and belonged to the person asking. Calling it common removed the effect."}
```

## Scarcity: how it works

Things seem more valuable when they are limited or about to vanish. **Commodity theory** puts it formally: a thing is valued to the extent that it is unavailable.

```study
{"who": "Worchel, Lee and Adewole", "year": "1975", "title": "Effects of supply and demand on ratings of object value. Journal of Personality and Social Psychology", "method": "People rated identical cookies served from a jar holding 2 cookies or a jar holding 10. In some conditions the supply dropped because of others' demand, in others by accident.", "sample": "200 female undergraduates over two experiments, according to secondary summaries.", "result": "Cookies from the jar of 2 were rated more attractive, more desirable and more costly. A drop in supply caused by demand raised value more than an accidental drop.", "status": "mixed", "statusNote": "No direct replication was found. A 1991 review pooled the commodity-theory studies, but its results were not checked for this lesson.", "href": "https://doi.org/10.1037/0022-3514.32.5.906"}
```

Do not confuse scarcity *marketing* with research on being short of money or time, sometimes called the **scarcity mindset**. That line of work (Shah, Mullainathan and Shafir 2012) studies how having too little narrows attention. When O'Donnell and colleagues (2021) repeated 20 of its studies, they found considerable variability, with some strong successes and some clear failures. The authors declined to give an overall replication rate.

**How to recognise it.** Countdown timers, "only 2 left", "limited edition", "almost sold out" next to every item.

**How to resist it.** Ask: would I want this at the normal price and the normal time? If you can, wait and check whether the timer or the stock warning is real.

```myth
Myth: Scarcity always raises desire.
Fact: The classic cookie study has not been directly repeated, and the separate scarcity-mindset research has a mixed replication record. Scarcity cues can work, but the evidence is thinner than the confidence with which they are used.
```

## When principles are stacked

Real campaigns rarely use one principle at a time. A "best-seller, only 3 left" badge mixes social proof with scarcity. An influencer who feels like a friend and wears a lab coat mixes liking with authority. Unity, the seventh principle from lesson 1, can wrap all of these in "people like us".

Practise naming them in these invented scenarios.

```viz influence-principle-sorter
{"set": "social"}
```

When you feel the pull of several cues at once, slow down. Stacking is a sign that someone has designed the situation, and a designed situation deserves a deliberate decision.

```note What researchers still argue about
**Can the two kinds of norm be separated?** In real messages, "most people do this" often implies "most people approve of this", so the line is blurry outside the lab.

**What drives authority effects?** Deference, identification with a shared goal, or both.

**Will the scarcity-mindset findings hold?** The 2021 audit leaves the field split between strong and failed results.

**How long do norm effects last?** Most norm studies measure weeks, not years.
```
