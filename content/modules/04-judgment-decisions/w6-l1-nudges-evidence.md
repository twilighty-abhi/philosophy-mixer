---
title: "Choice architecture and nudges: what the evidence says"
minutes: 45
summary: Small changes in how choices are laid out, such as a pre-ticked box, can shift what people do. This lesson looks at the classic results, then at what happened when researchers corrected for unpublished studies and when governments tested nudges on millions of people.
---

In some European countries almost everyone is registered as an organ donor. In others, very few people are. The difference may come down to a single box on a form: whether you have to tick it to become a donor, or tick it to stop being one.

```check
{"id": "hook", "q": "Country A asks people to tick a box if they want to be organ donors. Country B makes everyone a donor unless they tick a box to opt out. What would you predict?", "options": ["About the same share of donors in both, since people's real wishes do not change", "Far more donors in Country B", "Far more donors in Country A, because people resent being enrolled automatically"], "answer": 1, "explain": "Far more donors where donation is the default. Most people stay with whatever option is pre-set. How big that effect is in practice, and whether it saves lives, is what this lesson examines."}
```

Can something that small really move behaviour? And if it can, does it still work when governments try it on millions of people? The answers turn out to be "yes", "sometimes" and "less than the early papers suggested".

## Choice architecture and nudges

**Choice architecture** is the way options are presented: their order, which one is pre-selected, how they are worded, and how much effort each takes. There is no neutral design. Someone has to decide which option comes first on the menu and which box is ticked by default.

A **nudge**, a term made popular by Thaler and Sunstein's 2008 book, is a change in choice architecture that predictably alters behaviour without forbidding any option or changing incentives much. Examples include:

- **Defaults**: the option you get if you do nothing, such as automatic enrolment in a pension plan.
- Simpler forms.
- Reminders.
- Messages about what other people do.

Defaults are thought to work for several reasons at once: people tend to stick with the status quo, changing takes effort, inertia is powerful, and a default can feel like a recommendation.

Picture a form with a box you must tick to join a scheme. Doing nothing leaves you out. Now flip the form: you are in unless you tick to leave. Exactly the same options are available in both versions, and ticking takes the same few seconds. Yet everyone who does not get round to it, is unsure, or assumes the form reflects what most people do, ends up on whichever side the designer chose. Nobody was forced, and no price changed. That is the whole idea of a nudge in one checkbox.

```myth
Myth: Nudges are manipulation by definition.
Fact: Nudges can be transparent and are designed to leave every option open. Whether a particular nudge is ethical depends on its goal and on how openly it is used.
```

## The classic results

```study
{"who": "Johnson and Goldstein", "year": "2003", "title": "Do defaults save lives? Science", "method": "Compared effective consent rates for organ donation in 11 European countries with opt-in or opt-out systems, and ran an online experiment in which people chose under different defaults.", "sample": "11 countries; 161 respondents in the online experiment.", "result": "The four opt-in countries had effective consent between about 4% and 28%; the opt-out countries ranged from about 86% to 99.98%. The two groups did not overlap, with nearly 60 percentage points between them. Online, 42% agreed to be donors under opt-in, 82% under opt-out and 79% with no default.", "status": "disputed", "statusNote": "The direction of default effects is well supported, but headline nudge sizes shrink after correcting for publication bias, and consent on paper is not the same as organs actually donated.", "href": "https://doi.org/10.1126/science.1091721"}
```

```viz bars
{"title": "Agreed to be an organ donor, by default (Johnson and Goldstein 2003, online experiment)", "series": ["Agreed to be a donor"], "groups": [{"label": "Opt-in default", "values": [42]}, {"label": "Opt-out default", "values": [82]}, {"label": "No default", "values": [79]}], "caption": "161 respondents. The figures were read from the paper's chart labels, so there is a small chance of misreading. Notice that with no default, most people chose to donate."}
```

Notice the third bar. When people had to make an active choice with no default, 79% chose to donate, close to the opt-out figure. One reading is that the opt-in form was holding back a willingness that was already there.

But consent on a form is not the same as lives saved. Abadie and Gay (2006) studied 22 countries over 10 years. Other factors explained much of the variation in actual donation rates, but after controlling for them, presumed-consent laws still had a positive and sizeable effect. Their analysis is a useful check, though it measures something different from Johnson and Goldstein's raw consent gap, so the size of the real-world benefit is still debated.

```study
{"who": "Madrian and Shea", "year": "2001", "title": "The power of suggestion: inertia in 401(k) participation and savings behavior. Quarterly Journal of Economics", "method": "A large US company switched new employees to automatic enrolment in its retirement savings plan. The researchers compared employees hired before and after the change.", "sample": "Employees of one large US company.", "result": "Participation rose from 37.4% to 85.9% (these figures come from a quotation of the working paper's table, not the paper itself). Many people enrolled automatically also kept the default contribution rate and fund.", "status": "replicated", "statusNote": "Later work at three firms is reported to have found participation above 85% under automatic enrolment (seen in a summary, not checked against that paper).", "href": "https://doi.org/10.1162/003355301753265543"}
```

The second finding is the double edge of defaults. Inertia got people saving, but it also kept many of them at a default rate and fund that someone else had picked.

## The big meta-analysis

By 2022 there were hundreds of nudge studies. Mertens and colleagues pooled them in a meta-analysis: more than 200 studies, 447 effect sizes and over 2 million participants.

They reported the effect as **Cohen's d**, a standard way of expressing the size of a difference (zero means no effect). The original paper gave an average of d = 0.45. A published correction, which removed four results taken from a retracted paper and fixed coding errors, brought it to **d = 0.43** (95% interval 0.38 to 0.48), a small-to-medium effect. Defaults had the largest effect of any technique, d = 0.62.

Step through the views below. Start with "As published", then compare the types of nudge.

```viz
nudge-effect-estimates
```

## The problem of missing studies

**Publication bias** means that studies with significant results are more likely to be published than studies that found nothing. If many small studies found no effect and stayed in a drawer, the published record overstates the average.

Here is how that works. In the simulation below, the true effect is tiny. Small studies scatter widely by chance, and only some of the unremarkable ones get published. Hide the unpublished studies and see where the average of the rest lands.

```viz
publication-bias-funnel
```

Mertens and colleagues knew this and tested for it. They found moderate publication bias, and their own sensitivity analysis suggested the average would fall to d = 0.31 if the bias was moderate, and to d = 0.08 if it was severe.

Other researchers went further.

```study
{"who": "Maier, Bartoš, Stanley, Shanks, Harris and Wagenmakers", "year": "2022", "title": "No evidence for nudging after adjusting for publication bias. PNAS", "method": "Re-analysed the Mertens data with robust Bayesian meta-analysis, a method designed to correct for publication bias.", "sample": "The same studies as the Mertens meta-analysis.", "result": "The adjusted average was 0.04 (95% interval 0.00 to 0.14), against 0.43 unadjusted, or 0.11 (0.00 to 0.24) using only the most precise estimate from each study. For information and assistance nudges the evidence favoured no effect; for structure changes such as defaults it was undecided. They concluded that no evidence remains that nudges work on average, while noting that some nudges might still work.", "status": "disputed", "statusNote": "Mertens and colleagues replied that the letters underline publication bias and that their own sensitivity analyses had already shown smaller effects.", "href": "https://doi.org/10.1073/pnas.2200300119"}
```

A third group, Szászi and colleagues, made a different point. Effects vary so much from one nudge to another that a single average is misleading. Three other correction methods gave d = -0.01, 0.07 and 0.08. They saw no reason to expect large and consistent effects, with a few exceptions, defaults among them. Now look at view 3 in the chart above.

```check
{"id": "pubbias", "q": "What does the publication-bias critique show about nudges?", "options": ["That every nudge has zero effect", "That the published average overstates the typical effect, which may be small or close to zero once corrected", "That the Mertens meta-analysis made up its data"], "answer": 1, "explain": "Correcting for missing studies shrinks the average, perhaps to near zero. That is not the same as showing every nudge fails: effects vary a lot, and defaults are a likely exception."}
```

```myth
Myth: Publication bias proves that nudges do not work.
Fact: It shows that the published average is overstated. It does not show that every effect is zero, and the evidence for defaults holds up better than for other kinds of nudge.
```

## What happens at scale

There is another way to check: look at nudges that were tested whether or not they worked.

```study
{"who": "DellaVigna and Linos", "year": "2022", "title": "RCTs to scale: comprehensive evidence from two nudge units. Econometrica", "method": "Compared every randomised trial run by two large government nudge units, published or not, with nudge studies published in academic journals.", "sample": "126 randomised trials covering 23 million people.", "result": "Nudge-unit trials raised the target behaviour by 1.4 percentage points on average (8.0% over the control group); academic papers averaged 8.7 points (33.4%). About 70% of the gap was put down to selective publication, made worse by low statistical power (studies too small to detect effects reliably).", "status": "mixed", "statusNote": "Nudges did work on average at scale, but the effects were far smaller than the published literature suggests.", "href": "https://doi.org/10.3982/ECTA18709"}
```

```viz bars
{"title": "Average nudge effect, in percentage points (DellaVigna and Linos 2022)", "series": ["Increase in the target behaviour"], "groups": [{"label": "Academic journal papers", "values": [8.7]}, {"label": "Government nudge-unit trials", "values": [1.4]}], "unit": "", "max": 10, "caption": "The nudge units ran 126 trials covering 23 million people and counted every result. Most of the gap is explained by which academic studies get published."}
```

A gain of 1.4 percentage points is small, but it is real, and for something that costs little to apply to millions of people it can still be worthwhile. Benartzi and colleagues argued in 2017 that nudges often compare well with traditional policy tools when impact is weighed against cost, though they said more such calculations were needed, and the later evidence on effect sizes has made that case contested.

```myth
Myth: A nudge that worked in one paper will work anywhere.
Fact: Effects vary by domain, by population and by how the nudge is carried out. A single study's effect size is a poor guide to what will happen elsewhere.
```

Why would academic papers overstate the effect so much? Put the two pieces together. Many academic nudge studies are small, so their results scatter widely by chance, as in the funnel simulation. The ones that happen to land on a big effect are the ones most likely to be published. A nudge unit, by contrast, runs large trials and keeps every result, including the disappointing ones. Its average is less exciting, and more trustworthy.

## What to take away

Nudges can work, defaults most clearly. But the average effect at scale is much smaller than the early published literature suggested. When you meet a striking nudge result, ask: was this one study? Was it published because it worked? And what happened when someone tried it on a large, ordinary population?

```note What researchers still argue about
**Small but real, or about zero?** After bias correction, is the true average effect of nudges small but positive, or indistinguishable from zero? The answer probably differs by type, with defaults most robust.

**Proximal behaviour or real outcomes?** A default can change what people tick without changing what matters, such as organs donated or wealth at retirement. These longer-term outcomes are studied less often.

**Crowding out.** Some worry that cheap nudges let governments avoid more effective but harder structural policies. This is hard to test.
```
