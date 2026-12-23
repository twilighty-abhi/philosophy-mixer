---
title: Dark patterns
minutes: 40
summary: Some interfaces are designed to steer you into choices you would not otherwise make. This lesson names the main families, shows how common they are and how well they work, and gives you a routine for spotting and resisting them.
---

You try to cancel a subscription. The "Keep my plan" button is large and bright. The cancel option is a grey link, and clicking it leads to a survey, then an offer, then a page asking whether you are sure. Five screens later you give up.

Was that bad design, or design that worked exactly as intended?

```check
{"id": "hook", "q": "In a large online experiment, people were offered a paid data-protection plan. With no tricks, about 11% accepted. With aggressive interface tricks, roughly what share accepted?", "options": ["About 13%: tricks barely matter", "About 42%: nearly four times as many", "About 90%: almost everyone"], "answer": 1, "explain": "41.9% accepted with aggressive dark patterns, against 11.3% in the control group. Even mild tricks more than doubled acceptance, to 25.8%."}
```

## What a dark pattern is

Harry Brignull coined the term **dark pattern** in 2010 for interface designs that trick or steer users into choices they would not otherwise make, to the benefit of the business. His site, deceptive.design, catalogues examples.

You already have the tools to understand them. A dark pattern uses the same levers you met in weeks 1 to 4: effort, defaults, social proof, scarcity and how losses are framed. In the language of the last lesson, a dark pattern is a **nudge turned against the user**. A pension default serves the employee. A pre-ticked insurance add-on serves the seller.

## The five families

Gray and colleagues (2018) collected examples that designers themselves shared and sorted them into five broad strategies.

```study
{"who": "Gray, Kou, Battles, Hoggatt and Toombs", "year": "2018", "title": "The dark (patterns) side of UX design. Proceedings of CHI 2018", "method": "A qualitative analysis of examples of dark patterns collected from designers, sorted into categories.", "sample": "A corpus of practitioner examples; size not given in this course's sources.", "result": "Five broad strategies: nagging, obstruction, sneaking, interface interference and forced action.", "status": "not-tested", "statusNote": "This is a way of classifying designs, not an experiment, so there is nothing to replicate in the usual sense.", "href": "https://doi.org/10.1145/3173574.3174108"}
```

Here is each family with how it works, how to recognise it and how to resist it.

**Nagging.** Repeated interruptions asking for something you have already declined: the notification prompt that returns every session. It works by making yes cheaper than continuing to say no. *Resist* by treating the repetition as information about the seller, and by using settings that silence the prompt.

**Obstruction.** Making a task harder than it needs to be, most often cancelling. It exploits **effort aversion**: people avoid tasks that look tedious. *Recognise it* by comparing the steps to join with the steps to leave. *Resist* by checking how to cancel before you sign up, and by looking for a cancel-by-email route.

**Sneaking.** Hidden costs and slipped-in extras: a pre-ticked paid extra, a cost that appears only at the last step, a trial price in big type with the real price in grey. It exploits defaults. *Resist* by scanning every tick box and finding the month-two price before entering card details.

**Interface interference.** Visual tricks that make one option stand out and hide the other. One well-known type is **confirmshaming**: wording the decline option to make you feel foolish or guilty ("No thanks, I don't care about my safety"). *Resist* by reading the small option in neutral words and choosing on the merits.

**Forced action.** Requiring something unrelated before you can continue, such as access to your contacts. *Resist* by asking why it is needed. If the answer is "it isn't", leave or look for a way to skip it.

Other catalogues add types such as **fake urgency** (countdown timers), **fake social proof** ("1,284 people bought this today") and **trick questions**.

```myth
Myth: Dark patterns are just bad design.
Fact: Experiments show they raise sign-ups a lot, which gives businesses a reason to use them on purpose. Bad design would not reliably move people in the business's favour.
```

## Same levers, new setting

None of these tricks needed new psychology. Each one borrows a lever from earlier in this module and points it at the user.

- A **pre-ticked add-on** is a default, the strongest nudge type in the last lesson, used to sell you something.
- A **countdown timer** or **"only 2 left"** message is the scarcity principle from week 1, with the scarcity sometimes invented.
- A **"1,284 people bought this"** banner is social proof, again sometimes invented.
- **Confirmshaming** frames saying no as a loss of safety or status, the loss framing you met in week 2.
- **Obstruction** turns the inertia that makes defaults powerful into a wall: if leaving is tiring enough, people stay.

That mapping gives you a shortcut. When an interface makes you feel rushed, guilty, or as if everyone else has already said yes, ask which lever is being pulled and whether the claim behind it is true. The feeling of pressure is itself the clue.

One more difference from an ordinary nudge matters. A good nudge is easy to avoid. A dark pattern is usually built to make avoiding it costly, slow or embarrassing.

## Try the audit

The mock sign-up below contains eight dark patterns and three innocent elements across three screens. Find as many as you can before you open the last tab, which shows how well such tricks work on real people.

```viz
dark-pattern-signup-audit
```

## How common are they?

```study
{"who": "Mathur and colleagues", "year": "2019", "title": "Dark patterns at scale. Proceedings of the ACM on Human-Computer Interaction", "method": "An automated crawl of shopping websites, followed by analysis of the product pages for dark patterns.", "sample": "About 53,000 product pages from about 11,000 shopping websites.", "result": "1,818 dark pattern instances of 15 types in 7 broader categories, on 1,254 sites (about 11.1%), including fake countdown timers and low-stock messages. 183 sites used them deceptively. 22 third parties sold dark patterns as ready-made products.", "status": "not-tested", "statusNote": "Later crawls were not checked for this course, so whether the figures hold elsewhere is unknown here.", "href": "https://doi.org/10.1145/3359183"}
```

The last finding is worth pausing on. Some dark patterns are not invented by each shop. They are bought off the shelf.

```myth
Myth: Only obviously shady companies use dark patterns.
Fact: They turned up on more than one in ten of about 11,000 shopping websites, and 22 third parties sold them as ready-made products.
```

## Do they work?

This is the question that matters most, and one experiment answers it unusually well.

```study
{"who": "Luguri and Strahilevitz", "year": "2021", "title": "Shining a light on dark patterns. Journal of Legal Analysis", "method": "Two online experiments. People were offered an identity-theft protection plan, either neutrally or with mild or aggressive dark patterns built into the offer.", "sample": "Final samples of 1,963 (study 1) and 3,777 (study 2).", "result": "Study 1 acceptance: 11.3% in the control group, 25.8% with mild dark patterns, 41.9% with aggressive ones (37.2% if dropouts are counted as declining). Aggressive patterns produced a strong backlash; mild ones did not. Less-educated people were more susceptible to mild patterns.", "status": "not-tested", "statusNote": "Two large experiments by the same authors. No independent replication was found for this course.", "href": "https://doi.org/10.1093/jla/laaa006"}
```

Look at the middle number. Mild dark patterns more than doubled acceptance and did not provoke a backlash. That is the combination that should worry you most: the tricks you are least likely to notice or complain about still work.

```check
{"id": "mild", "q": "Why are mild dark patterns arguably more of a problem than aggressive ones, based on Luguri and Strahilevitz?", "options": ["They raise acceptance more than aggressive ones do", "They still more than double acceptance, but people do not push back against them", "They are illegal, while aggressive ones are not"], "answer": 1, "explain": "Aggressive patterns raised acceptance most but triggered a backlash. Mild ones raised it from 11.3% to 25.8% without one, so they are effective and hard to notice."}
```

One honest limit: this evidence is about bundles of patterns in one kind of offer. There is no figure in this course for how well each family works on its own.

```myth
Myth: People always notice when they are being tricked.
Fact: Mild patterns more than doubled acceptance without provoking a backlash, which suggests many people did not notice or did not mind. Only aggressive patterns produced strong pushback.
```

## What regulators are doing

Rules are patchy and still developing.

In the United States, the Federal Trade Commission published a staff report, *Bringing Dark Patterns to Light*, in September 2022. The Commission voted 5-0 to release it, and it grew out of a workshop held in April 2021.

In the European Union, Article 25 of the **Digital Services Act** (Regulation (EU) 2022/2065) bars online platforms from designing interfaces that deceive or manipulate users, or that impair their ability to make free and informed decisions. The article itself does not use the phrase "dark pattern", though an accompanying recital does, and it lets the Commission issue guidelines. This summary comes from legal commentary rather than a reading of the official text, and enforcement is still evolving.

```myth
Myth: Dark patterns are illegal everywhere.
Fact: Rules differ by country and are still being worked out. Legal protection is not a substitute for spotting them yourself.
```

## A routine for any sign-up

Four questions catch most dark patterns:

1. **Is the option I want visible?** If declining is a grey link, slow down.
2. **Is the full cost clear before I commit?** Find the price after the trial, and untick every box you did not choose.
3. **Does leaving take more steps than joining?** Check the cancellation route first.
4. **Is the urgency real?** Timers and "only 2 left" messages can be fake.

Then a few habits: screenshot the terms when you sign up, put a calendar reminder a few days before any free trial ends, and report designs that cross the line.

```note What researchers still argue about
**Persuasion or deception.** Where to draw the line between persuasive design, which every interface does, and deceptive design is not settled.

**Measuring harm.** When users clicked "accept" themselves, it is hard to measure what they lost.

**Regulation.** How effective new rules will be, and how they will be enforced, is still unknown.

**Personalisation.** How interfaces tailored to each user by AI could change dark patterns is an open question.
```
