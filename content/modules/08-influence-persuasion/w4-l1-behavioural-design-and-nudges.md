---
title: Behavioural design and nudges
minutes: 40
summary: Defaults, reminders and the layout of a form can change what people do without changing what they are allowed to do. This lesson covers how nudges work, how big their effects really are once publication bias is accounted for, and how to tell a nudge that helps you from one that helps the designer.
---

In some countries almost everyone is registered as an organ donor. In others, few are. It is tempting to explain that by national character: generosity, religion, trust in doctors. Researchers who looked more closely found that the gap lined up, at least in part, with something much more boring: whether the form asked you to tick a box to opt in, or to tick a box to opt out.

```check
{"id": "hook", "q": "Pooled across hundreds of published studies, nudges look fairly effective. What happens to the average effect when governments test nudges in large real-world trials?", "options": ["It gets bigger, because real life has higher stakes", "It stays about the same", "It gets much smaller"], "answer": 2, "explain": "Much smaller. A study of 126 trials run by two US nudge units found an average effect of about 1.4 percentage points, against about 8.7 in published academic papers. Most of that gap is explained by which results get published."}
```

## Choices always have a shape

**Choice architecture** is the way a choice is presented: the order of options, which one is pre-selected, the wording, how many steps it takes. There is no neutral version. Something has to be listed first, and a form has to start either ticked or unticked.

A **nudge**, a term popularised by Thaler and Sunstein in 2008, is a feature of choice architecture that predictably changes behaviour without forbidding any option or changing incentives much. A nudge is meant to be easy and cheap to avoid. Putting fruit at eye level is a nudge. Banning crisps is not.

The rest of this lesson takes the main nudges one at a time, then asks how big their effects really are.

## Defaults: the option you get by doing nothing

A **default** is the option you end up with if you do nothing. Defaults are among the most powerful nudges studied.

**How it works.** Three things are thought to operate together. **Inertia**: changing the setting takes effort, and people put it off. **Perceived endorsement**: the pre-set option looks like the recommended one. **Effort**: thinking through the alternatives is work.

Johnson and Goldstein (2003) compared organ-donation consent in opt-in and opt-out countries and found far higher effective consent in opt-out countries. The country percentages often quoted for this study could not be confirmed for this course, so they are not given here.

```study
{"who": "Johnson and Goldstein", "year": "2003", "title": "Do defaults save lives? Science", "method": "A comparison of organ-donation consent rates in countries with opt-in and opt-out systems, plus an online experiment on default choices.", "sample": "Countries, plus online participants. Sample details not confirmed for this course.", "result": "Far higher effective consent in opt-out countries. A related online experiment is reported to have found 42% consent under an opt-in default, against 82% and 79% under opt-out defaults (secondary report).", "status": "disputed", "statusNote": "Defaults do change behaviour, but nudge effects shrink greatly once publication bias is corrected (Maier and colleagues 2022), and the organ-donation effect itself was not tested directly in the evidence reviewed. The country comparison is also confounded by other national factors such as medical infrastructure.", "href": "https://doi.org/10.1126/science.1091721"}
```

The clearest evidence comes from pensions. In the United States, many employers offer a retirement savings plan called a **401(k)**. Madrian and Shea (2001) studied a large company that switched from asking new staff to sign up to enrolling them automatically, with the option to leave.

```study
{"who": "Madrian and Shea", "year": "2001", "title": "The power of suggestion. Quarterly Journal of Economics", "method": "One large US company changed its 401(k) pension plan from opt-in to automatic enrolment, and participation was compared under the two systems.", "sample": "Employees of one large company.", "result": "Participation among employees in their 3rd to 15th month rose from 37% to 86% (figure from an NBER summary). Many automatically enrolled employees also kept the default contribution rate and fund.", "status": "replicated", "statusNote": "An NBER summary reports similar boosts of 50 to 67 percentage points at other large employers. Those later papers were not opened for this course.", "href": "https://doi.org/10.1162/003355301753265543"}
```

```viz bars
{"title": "Opt in against automatic enrolment or opt out", "series": ["Opt in", "Automatic enrolment or opt out"], "groups": [{"label": "Pension participation (Madrian and Shea 2001)", "values": [37, 86]}, {"label": "Online organ donor consent (2004 experiment)", "values": [42, 82]}], "caption": "Pension figures from an NBER summary of Madrian and Shea, for employees in months 3 to 15 at one company. Organ donor figures are from a secondary report of a related online experiment; a second opt-out condition gave 79%."}
```

**How to recognise it.** Pre-ticked boxes, "recommended" settings, plans that renew unless you cancel, and any option labelled as standard.

**How to resist it, when you need to.** Defaults are not always against you: the pension default helped most of those employees. The skill is to notice that a default is a choice someone else made for you, and to ask whether you would pick it from a blank form.

## Commitment: saving more tomorrow

Thaler and Benartzi (2004) designed **Save More Tomorrow**. Instead of asking people to save more now, it asks them to commit in advance to raising their saving rate each time they get a pay rise. The cost is pushed into the future, to moments when pay is rising anyway.

In the first implementation, 78% of those offered the plan joined. Of those, 80% stayed in through the fourth pay rise, and their average saving rate rose from 3.5% to 13.6% over 40 months. One caution: a US Department of Labor review noted that the comparison between joiners and non-joiners did not control for differences that already existed between them.

**How to recognise it.** Requests to commit now to something that starts later: price rises that begin after a free period, gym contracts that start next month.

**How to resist it.** Commitments that start later are easy to say yes to. Picture the cost arriving today and decide on that basis.

## Norms and simplification

Two other common nudges you met in week 1. **Social norm** messages tell you what most other people do. **Simplification** removes steps, such as pre-filling a form. Both are cheap and widely used. Their opposite is **sludge**: friction that makes a good action harder, such as a cancellation process with five screens.

```myth
Myth: Nudging is a kind of mind control.
Fact: Most nudges are visible and easy to avoid: you can untick the box. The ethical worry is about covert nudges, and about nudges that serve the designer rather than you.
```

## How big are nudge effects, really?

This is where the field became contentious. Mertens and colleagues (2022) pooled more than 200 studies, 447 effect sizes from about 2.15 million participants. Use the first view in the chart below to see the result by nudge type.

```viz
nudge-effect-shrinkage
```

```study
{"who": "Mertens and colleagues", "year": "2022", "title": "The effectiveness of nudging. PNAS", "method": "A meta-analysis of choice architecture studies across many areas of behaviour.", "sample": "447 effect sizes, n = 2,148,439 after a published correction.", "result": "Average effect d = 0.43 (95% CI 0.38 to 0.48). Defaults d = 0.62; decision structure 0.54, information 0.34, assistance 0.28. Food choices responded most. The originally published figure was 0.45; a correction removed a retracted paper and fixed coding errors.", "status": "disputed", "statusNote": "The authors themselves reported moderate publication bias. After adjusting for it, other researchers found much smaller effects or no evidence of an average effect.", "href": "https://doi.org/10.1073/pnas.2107346118"}
```

The catch is **publication bias**: studies with impressive results are more likely to be written up and published than studies that found nothing. If that happens, an average of published studies is too high. The model below shows how.

```viz
nudge-publication-bias-funnel
```

Set the true effect to 0.10 and keep "journals favour significant results" on. The published average lands well above the truth, because the small studies that happened to overshoot are the ones that get published. Switch the filter off and the average comes back to the truth.

Three groups applied corrections to the nudge evidence:

- **Maier and colleagues (2022)**, in a short letter, used a method called robust Bayesian meta-analysis on Mertens's data. They found strong evidence of publication bias in every area except food, and after adjusting for it, no evidence for an average nudge effect. They also noted that results vary so much between studies that some nudges may still work.
- **Szaszi and colleagues (2022)** estimated bias-adjusted averages between d = 0.08, if bias is severe, and d = 0.31, if it is moderate. They argued against expecting large, consistent nudge effects.
- Defenders reply that these correction methods rest on strong assumptions, and that some types, such as defaults, remain well supported.

Switch the first chart to "after bias correction" to see the spread.

Real-world trials give a separate check that does not rely on statistical correction.

```study
{"who": "DellaVigna and Linos", "year": "2022", "title": "RCTs to scale. Econometrica", "method": "Every randomised trial run by two US government nudge units, compared with published academic nudge trials.", "sample": "126 randomised trials covering 23 million people.", "result": "Academic papers averaged an 8.7 percentage point increase in take-up. The nudge-unit trials averaged 1.4 points. Selective publication, made worse by low statistical power, explained about 70% of the gap.", "status": "replicated", "statusNote": "Nudges did work on average in the nudge-unit trials, but much less than the papers suggested. An earlier working paper said publication bias could explain the whole gap.", "href": "https://doi.org/10.3982/ECTA18709"}
```

```check
{"id": "scale", "q": "A news story says a text-message reminder raised vaccination by 15 percentage points in one published study. Based on DellaVigna and Linos, what should you expect if a government rolls it out?", "options": ["About the same 15 points", "A much smaller effect, possibly a few points", "No effect at all, because nudges do not work"], "answer": 1, "explain": "Nudge-unit trials averaged about 1.4 points against 8.7 in academic papers. Nudges still worked on average, just far less than the published studies suggested."}
```

An earlier review by Hummel and Maedche (2019) covered 100 publications and 317 effect sizes. According to an interview with the authors, rather than the paper itself, only 62% of the treatments were significant, and defaults again came out on top.

```myth
Myth: If a nudge works in a published paper, it will work at scale.
Fact: The scale trials show much smaller effects. Selective publication and small studies make published nudge results look larger than they are.
```

## Nudge, boost, shove, or dark pattern?

Four related ideas are worth keeping apart:

- A **nudge** steers through choice design and leaves every option open.
- A **boost** builds your own decision skills instead of steering you, for example teaching you how to read a risk.
- **Sludge** is friction that makes a good action harder.
- A **dark pattern**, the subject of the next lesson, is choice design that serves the designer against the user.

Three questions sort a nudge you meet in daily life. Is it **transparent**, so you could see it if you looked? Would you **endorse it on reflection**, if someone explained it to you? And does the nudger **gain at your expense**? A pension default passes all three. A subscription that renews silently into a higher price fails the last two.

```check
{"id": "kind", "q": "A banking app shows you a short interactive lesson on how compound interest works before you choose a savings account. Which kind of intervention is this?", "options": ["A nudge", "A boost", "Sludge"], "answer": 1, "explain": "It builds your own skill at judging the options rather than steering you towards one. That is the defining feature of a boost."}
```

```note What researchers still argue about
**True size.** How large nudge effects are once publication bias is corrected depends on assumptions that researchers dispute.

**Persistence.** Whether nudge effects last over time or fade is not well established.

**Autonomy.** Whether nudging respects people's choices or exploits their biases is an ethical argument, not just an empirical one.

**Alternatives.** How nudges compare with boosts and with structural policies such as taxes and regulation is still being worked out.
```
