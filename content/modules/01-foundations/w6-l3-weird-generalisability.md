---
title: WEIRD samples and the limits of generalisation
minutes: 40
summary: Most of what psychology knows about "people" comes from a thin and unusual slice of humanity. This lesson gives the numbers, shows two findings that change across populations, and explains what researchers and readers can do about it.
---

Suppose you wanted to know what humans are like: how they see, how they share, what counts as fair. And suppose you answered that question by studying undergraduate students at a handful of American universities.

You would probably object that this is a strange way to learn about humanity. Yet for much of psychology's history, that is roughly what happened.

```check
{"id": "hook", "q": "Across the top journals in six areas of psychology from 2003 to 2007, roughly what share of research participants came from Western industrialised countries?", "options": ["About half", "About three quarters", "About 96%"], "answer": 2, "explain": "About 96%, from countries holding about 12% of the world's population. The United States alone supplied 68% of participants."}
```

## What WEIRD means

In 2010 Henrich, Heine and Norenzayan gave the problem a memorable name. **WEIRD** stands for **W**estern, **E**ducated, **I**ndustrialised, **R**ich and **D**emocratic.

Their argument had two parts. First, most behavioural science draws its participants from WEIRD societies. Second, on many measures, people from WEIRD societies are unusual compared with the rest of humanity. Put the two together and you get a problem: results from an unusual group are being treated as facts about all humans.

```study
{"who": "Henrich, Heine and Norenzayan", "year": "2010", "title": "The weirdest people in the world? Behavioral and Brain Sciences", "method": "A review comparing findings across populations in many areas, including visual perception, fairness, cooperation, spatial reasoning, categorisation, moral reasoning, reasoning styles and self-concepts.", "sample": "Many studies reviewed. The sampling figures come from Arnett's (2008) count of top journals in six areas of psychology, 2003 to 2007.", "result": "68% of research subjects came from the US and 96% from Western industrialised countries, which hold about 12% of the world's population. 73% of first authors were at American universities. Across many measures, WEIRD participants were often unusual compared with other humans, sometimes at the extreme end of the range.", "status": "not-tested", "statusNote": "A review, so not something to replicate as a whole. Its sampling figures are descriptive, and later audits (Rad and colleagues 2018; Thalmayer and colleagues 2021) are consistent with them.", "href": "https://doi.org/10.1017/S0140525X0999152X"}
```

## How skewed is the sample?

Look at the numbers as squares, each one per cent. Switch between who is studied and who lives on Earth.

```viz
weird-sample-waffle
```

The original count came from Arnett (2008), in a paper titled "The neglected 95%". He found that six leading American Psychological Association journals focused heavily on Americans, who make up under 5% of the world's population.

The skew does not stop at country. In the *Journal of Personality and Social Psychology*, 67% of the American samples consisted only of psychology undergraduates. Even inside a WEIRD country, participants tend to be young students, which narrows the range of age, education and income.

```myth
Myth: Student samples are useless.
Fact: Students are convenient and useful for many questions. The problem is using them as the basis for claims about all humans.
```

## Has it changed?

Thalmayer, Toscanelli and Arnett went back in 2021 to see.

```study
{"who": "Thalmayer, Toscanelli and Arnett", "year": "2021", "title": "The neglected 95% revisited: is American psychology becoming less American?", "method": "An update of Arnett's 2008 count, using the same six journals.", "sample": "Articles published from 2014 to 2018.", "result": "Authors and samples were on average a little over 60% American. The drop came mainly from more authors and samples in other English-speaking and Western European countries. The countries represented hold about 11% of the world's population, and authors and samples from the majority world were 4 to 5%.", "status": "not-tested", "statusNote": "A descriptive count, not an experiment. The figures here come from the paper's abstract.", "href": "https://doi.org/10.1037/amp0000622"}
```

So the United States' share fell, but most of the world is still barely present. A separate audit of the journal *Psychological Science* by Rad, Martingano and Ginges (2018) found that almost all of its research relied on Western samples, and that papers rarely reflected on that limit.

```myth
Myth: The WEIRD problem has been fixed.
Fact: Progress is partial. The share of American samples has fallen, but mostly in favour of other Western countries. The majority world is still only a few per cent of authors and samples.
```

## Finding 1: what counts as a fair offer

In the **Ultimatum Game**, one person (the proposer) is given a sum of money and offers some share of it to another person (the responder). If the responder accepts, both keep their shares. If the responder rejects, both get nothing. A related game, the **Dictator Game**, removes the responder's power to reject.

Among students in the US, Europe and Asia, proposers in the Ultimatum Game typically offer 40 to 50%, and the most common offer is 50%. That looked like a stable fact about human fairness.

Then researchers ran these games much more widely. A 2001 study by Henrich and colleagues took them to 15 small-scale societies. In their 2010 review, Henrich, Heine and Norenzayan show that offers vary across societies, and that in the Dictator Game the US adult sample sits at the extreme end of the range of average offers. The "typical" human, measured in American students, turned out not to be typical.

## Finding 2: a line that looks longer

The second example is a visual illusion. Try it before reading on.

```viz
muller-lyer-match
```

In the **Müller-Lyer illusion**, two lines of equal length look different because of the fins at their ends. Data from Segall and colleagues (1966), covering 16 societies and reviewed by Henrich and colleagues, show that people differ in how strongly they see it. American undergraduates sat at the extreme end: they needed one line to be about a fifth longer than the other before they judged the two equal. San foragers of the Kalahari were unaffected.

This is a striking case, because vision seems like the kind of basic process that should be the same everywhere. It suggests that even perception may not be identical across human populations. Why it differs is a separate question that this lesson does not try to settle.

```check
{"id": "ml", "q": "In the Müller-Lyer data reviewed by Henrich and colleagues, where did American undergraduates fall?", "options": ["In the middle of the range, close to typical", "At the extreme end, more affected than any other group", "Unaffected by the illusion"], "answer": 1, "explain": "American undergraduates anchored the extreme end, needing one line about a fifth longer before judging them equal. San foragers were unaffected."}
```

## What does and does not follow

None of this means every finding from WEIRD samples is wrong elsewhere. Some processes, such as basic aspects of vision and memory, are likely more universal; social and cultural phenomena likely vary more. The honest position is that **without testing, we do not know which is which**.

That is why large multi-country projects matter.

```study
{"who": "Klein and colleagues (Many Labs 2)", "year": "2018", "title": "Many Labs 2: investigating variation in replicability across samples and settings", "method": "The same 28 published findings were repeated in many labs at once, using the same procedures.", "sample": "125 samples in 36 countries and territories.", "result": "According to the abstract, how much results varied depended more on which effect was being studied than on the sample or setting. Exploratory comparisons found little difference in results between WEIRD and less WEIRD cultures.", "status": "mixed", "statusNote": "The project is recorded as mixed: about half of the 28 findings replicated (54% at p < .05, 50% at the stricter p < .0001).", "href": "https://doi.org/10.1177/2515245918810225"}
```

So for those 28 effects, the sample mattered less than many feared. That does not cancel the WEIRD problem: Many Labs 2 tested a particular set of findings, and the ultimatum and illusion results show that some findings do vary a lot. It does show that the question is empirical: you have to test it, effect by effect.

```myth
Myth: A finding from a WEIRD sample is probably wrong for everyone else.
Fact: It may or may not generalise. WEIRD sampling means the evidence has not been tested widely enough, not that the result is false.
```

## What researchers can do

Three ideas have been proposed.

**Constraints on generality.** Simons, Shoda and Lindsay (2017) proposed that every empirical paper should include a short statement saying which populations, materials and conditions the authors expect the result to hold for, and why. Instead of readers assuming a finding applies to "people", the authors have to say which people.

**Measuring cultural distance.** Muthukrishna and colleagues (2020) built a tool, using data from the World Values Survey, that measures how culturally and psychologically distant a society is from the US or from China. They found that this distance predicts various psychological outcomes. It can help researchers choose where to test a finding next.

**Diverse sampling.** Above all, test findings in varied populations, and treat universality as a hypothesis to be checked, not a default.

## What you can do as a reader

When you meet a claim about what "people" do, ask:

1. **Who was actually studied?** Which country, which age group, students or not?
2. **What does the paper claim?** Does it say "people", or does it say which people?
3. **Has it been tested elsewhere?** Has anyone replicated it in a different population?

Try it on a study you already know. Loftus and Palmer's first wording experiment, from last week, used 45 students. That tells you the effect was found in one group of students; it does not tell you whether it holds for older adults, for people in other countries, or for people reading in another language. The study is still useful. It just has a narrower base than its fame suggests, and a constraints-on-generality statement would say so.

You will meet this question again and again in later modules. It is one of the most useful habits this course can give you.

```note What researchers still argue about
**Which processes are universal?** There is no settled list of what is shared by all humans and what depends on culture. Many Labs 2 and the ultimatum and illusion findings point in different directions for different effects.

**Studying the rest of the world fairly.** How should research in under-represented countries be funded and run, with local researchers and expertise as partners rather than as data collectors?

**Is "WEIRD" too crude?** Some argue a single label hides the great variety of people within countries, including within WEIRD ones.
```
