---
title: Ethics in practice: consent, deception, animals and data
minutes: 40
summary: What an ethics review actually checks, when it can be right to mislead participants, how animal research is limited by the 3Rs, and what a huge Facebook experiment revealed about consent in the age of online platforms.
---

In 2012 Facebook adjusted the News Feeds of hundreds of thousands of users. Some saw slightly fewer positive posts from their friends; some saw slightly fewer negative ones. Then the researchers measured what those users went on to post. Nobody was individually asked to take part.

When the paper was published in 2014, it set off a public argument.

```check
{"id": "hook", "q": "The users had all agreed to Facebook's terms of service when they signed up. Does that count as informed consent to take part in a research experiment?", "options": ["Yes: they agreed to the terms, so they consented", "Not clearly: research consent usually means knowing about the specific study, its risks and the right to refuse or opt out", "Consent is not needed for online research"], "answer": 1, "explain": "The journal itself later published an editorial expression of concern saying the study may not have fully followed the principles of informed consent and allowing people to opt out. Agreeing to general terms is not the same as agreeing to a specific experiment."}
```

The Facebook case brings together nearly every issue in this lesson. Before returning to it, here is how ethics works day to day.

## What an ethics review checks

In most countries, a research proposal goes to a committee before any data are collected. In the US it is called an **Institutional Review Board** (IRB); elsewhere it is usually a **research ethics committee**.

The committee checks:

- **risks and benefits:** are the risks as small as they can be, and justified by what might be learned?
- **consent:** will people understand what they are agreeing to, and agree freely?
- **privacy:** how will data be stored and protected?
- **selection of participants:** is anyone being targeted unfairly, or pressured?
- **withdrawal and debriefing:** can people stop, and will they be told the truth afterwards?

Studies with minimal risk may get a lighter review. The exact rules differ by country and institution.

```myth
Myth: Ethics boards exist to block research.
Fact: Their purpose is to protect participants and to improve studies. Asking "what could go wrong for the people in this study?" before it starts is part of good design.
```

## Informed consent in practice

**Informed consent** means a person agrees to take part after understanding the purpose of the study (as far as it can be told), what will happen, the risks and benefits, and their right to withdraw at any time. The agreement must be voluntary.

Some people need extra protection because their freedom to refuse is limited: children, patients, prisoners, and others in dependent positions. A student asked to join a study run by their own lecturer, for instance, may not feel free to say no.

## When is deception allowed?

Some studies cannot tell participants their real purpose, because knowing would change how they behave. You met this in week 5 as demand characteristics. So some studies use **deception**: a cover story, or holding back the true aim.

The usual safeguards are strict:

1. Use deception only if no honest design would work.
2. The study must have real value.
3. The risks must be minimal.
4. Participants are told the truth as early as possible and offered the chance to withdraw their data.

That last step is **debriefing**: after the study, participants are told the true purpose, why deception was used, and are invited to ask questions and pull out their data. Debriefing can reduce harm, but it cannot always remove it.

The debate is real. Critics argue that deception damages participants' dignity and the public's trust in research. Defenders argue that some knowledge, about conformity or obedience for example, cannot be gained any other way. Different fields draw the line differently: experimental economics forbids deception altogether.

The Belmont principles from the last lesson help you weigh it. Deception sits uneasily with **respect for persons**, because nobody can fully consent to something they have not been told. **Beneficence** asks whether the knowledge gained is worth the risk, and whether the risk has been kept as small as possible. A cover story in a five-minute memory task and a cover story in a study that causes real distress are very different cases, even though both are "deception".

```myth
Myth: Deception is never allowed in research.
Fact: In psychology and many other fields it is allowed, but only under strict conditions and with debriefing. Some fields, such as experimental economics, do forbid it.
```

## Privacy and data

Data should be stored securely, stripped of names and other identifiers where possible (**de-identified**), and shared only in ways people agreed to.

There is a catch. "Anonymous" data can sometimes be **re-identified**, especially when a dataset is rich: combining several harmless-looking pieces of information can be enough to single someone out. Sharing data openly makes research more valuable and easier to check, but it raises exactly this risk. Honest reporting and avoiding fabrication are ethical duties too, as module 0 showed.

## Practise: you are the board

Take four invented proposals to a review. For each, give a verdict and name the main principle at stake, then see the questions a board would ask.

```viz
ethics-review-board
```

## Animal research and the 3Rs

Animals are used in some psychology and neuroscience research, and such studies are reviewed by animal-care committees. The standard framework comes from a 1959 book by Russell and Burch.

```study
{"who": "Russell and Burch", "year": "1959", "title": "The Principles of Humane Experimental Technique (book)", "method": "A book setting out principles for humane use of animals in experiments.", "sample": "None. It is a set of principles.", "result": "The 3Rs, as usually summarised: replacement (use alternatives to animals where possible), reduction (use the fewest animals that will answer the question), and refinement (minimise suffering).", "status": "not-tested", "statusNote": "A set of principles, not a finding. The book's existence was confirmed for this course, but the summary of the 3Rs follows standard accounts, not a reading of the text."}
```

- **Replacement:** could the question be answered without animals at all?
- **Reduction:** what is the smallest number of animals that will give a clear answer?
- **Refinement:** how can pain and distress be kept as low as possible?

Whether animals should be used in research at all depends partly on their moral status, which is a continuing debate. Module 10 touches on animal minds.

## Back to Facebook

```study
{"who": "Kramer, Guillory and Hancock", "year": "2014", "title": "Experimental evidence of massive-scale emotional contagion through social networks. PNAS, 111(24), 8788-8790", "method": "For one group, each emotionally positive post in their News Feed had a 10 to 90% chance of being hidden (the chance depended on user ID); for another, negative posts were hidden in the same way. The researchers then counted positive and negative words in what users posted.", "sample": "689,003 Facebook users; over 3 million posts and 122 million words analysed.", "result": "People who saw fewer positive posts wrote slightly fewer positive words and more negative words, and vice versa. The effects were very small: d = 0.02 for the drop in positive words and d = 0.001 for the rise in negative words.", "status": "not-tested", "statusNote": "There is no entry in the replication records used for this course, so its status was not assessed. The figures come from the paper itself.", "href": "https://doi.org/10.1073/pnas.1320040111"}
```

Notice two numbers. The sample was enormous, nearly 700,000 people. And the effects were tiny. **Cohen's d** measures the size of a difference in standard deviations. Explore what d = 0.02 and d = 0.001 look like.

```viz
tiny-effect-overlap
```

With that many people, even a nearly invisible effect can be detected. That raises an ethical question of its own: is it acceptable to nudge the emotions of hundreds of thousands of people for an effect this small, without asking them?

On 22 July 2014 the journal, PNAS, published an **editorial expression of concern** signed by its editor-in-chief. According to summaries of the notice, it said the authors had argued the work was consistent with Facebook's Data Use Policy, but that it was a matter of concern that the data collection may have involved practices not fully consistent with obtaining informed consent and allowing participants to opt out. It added that Facebook, as a private company, was not obliged to follow the US research regulation known as the **Common Rule** (45 CFR 46), and on that basis the editors judged publication appropriate.

```check
{"id": "fb", "q": "What is the main ethical lesson of the Facebook study?", "options": ["Online experiments should never be run", "Large effects require large samples", "When companies run experiments on users, the line between product testing and research blurs, and consent standards can slip through the gap"], "answer": 2, "explain": "When a platform's change to what users see is designed and published as research on emotions, the usual research protections, especially informed consent and the right to opt out, may not have been applied."}
```

The deeper point is that online platforms blur the line between **product testing** and **research**. Changing what users see to improve a product looks like ordinary business. Changing it to study their emotions, and publishing the result, is an experiment on people.

## Rules are a floor

Ethics review sets a minimum, not a goal. Good researchers also think about cultural context, power differences between researchers and participants, how communities that take part can share in the benefits, and how the results might be used once published.

```note What researchers still argue about
**When is deception justified?** There is no agreed line. Psychology allows it under conditions; experimental economics forbids it.

**How should platforms experiment?** Should companies that test changes on millions of users follow research consent rules when they study behaviour or publish results?

**Tiny effects, huge numbers.** Is a manipulation with a very small effect on each person acceptable when it touches hundreds of thousands of people? Researchers and ethicists disagree.
```
