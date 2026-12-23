---
title: Natural frequencies and Bayesian reasoning in medicine
minutes: 40
summary: Why a positive screening result usually means much less than it seems, why doctors often get this wrong, and how two simple changes of format, counts instead of percentages and absolute instead of relative risk, make health numbers understandable.
---

A woman has a routine mammogram, and it comes back positive. Her doctor knows three facts. About 1 in 100 women her age has breast cancer. The test catches 9 in 10 cancers. And it gives a false alarm in about 9 in 100 healthy women.

She asks the obvious question: how likely is it that I have cancer?

```check
{"id": "hook", "q": "Using those three facts, what is the best estimate of the chance that she has breast cancer?", "options": ["About 90%", "About 81%", "About 10%", "About 50%"], "answer": 2, "explain": "About 10%. Most women who test positive do not have cancer, because the healthy group is so much bigger that its false alarms outnumber the real cases. When this question has been put to doctors, many answered around 90%."}
```

If you have done the Bayes lesson in week 4, you may have got this right. Now imagine getting it right on a Monday morning, in a hurry, with a frightened patient in front of you, and the numbers given as percentages. That is the real problem this lesson is about.

## What screening is up against

**Screening** means testing people who have no symptoms, to catch a disease early. That sounds like pure gain, but it has a built-in difficulty. Most people screened are healthy. So even a small false-alarm rate, applied to a big healthy group, produces a lot of false alarms.

Four terms describe any test:

- **Prevalence** (the base rate): how common the condition is in the group being tested.
- **Sensitivity**: the share of people with the condition whom the test catches.
- **False-positive rate**: the share of healthy people whom the test wrongly flags.
- **Positive predictive value (PPV)**: the share of positive results that are real cases.

PPV is what the patient wants to know. It depends on all three of the other numbers, not just on how "accurate" the test is.

```myth
Myth: A test that is 90% accurate gives you 90% certainty.
Fact: How much a positive result means depends on how common the condition is. A test that catches 90% of cases can still be wrong about most of the people it flags if the condition is rare.
```

## Same test, different people

Because PPV depends on prevalence, the same test can mean very different things in different groups. Take the same mammogram, with the same sensitivity and false-alarm rate, and imagine, hypothetically, a group of 1,000 women in which 1 in 10 has cancer instead of 1 in 100.

- 100 have cancer, and the test catches 90 of them.
- 900 do not, and 9% of them, 81 women, get a false alarm.
- So 171 test positive, and 90 of them have cancer: just over half.

Nothing about the machine changed. Only the group did. This is why a positive result means more when a test is used in a group where the condition is common than when it is used to screen everyone, and why the first question to ask about any result is "how common is this in people like me?"

## The same problem, two ways

Below is the mammography problem in two formats. Answer version A first, honestly, before you look at version B.

```viz
natfreq-mammography-formats
```

Version B is written in **natural frequencies**: counts of people, as you would get them by following a real group, with the base rate built in. Of 1,000 women, 10 have cancer, and the test catches 9. Of the 990 without cancer, about 89 get a false alarm. So 9 + 89 = 98 women test positive, and 9 of them have cancer. That is about 9%, close to 1 in 10.

Version A uses **conditional probabilities**, such as "if she has cancer, the probability of a positive test is 90%". Percentages like these are **relative frequencies**: each one is a share of a different group, and the group sizes have been thrown away. To get the answer you have to rebuild them, which takes several steps of multiplying and dividing. With counts, the hard part has already been done.

```check
{"id": "format", "q": "Why does the natural-frequency version need fewer steps?", "options": ["Because it uses smaller numbers", "Because the counts already carry the base rate, so you only need to compare 9 with 98", "Because it leaves out the false positives"], "answer": 1, "explain": "Natural frequencies keep the group sizes. Once you know that 9 of the 98 positives are real, the answer is one division. Percentages have lost that information, so you must rebuild it."}
```

## What happened when doctors were tested

```study
{"who": "Gigerenzer, Gaissmaier, Kurz-Milcke, Schwartz and Woloshin", "year": "2007", "title": "Helping doctors and patients make sense of health statistics. Psychological Science in the Public Interest", "method": "A review of statistical understanding in health care. It reports a session in 2007 where gynaecologists at a continuing-education course were given the mammography problem as conditional probabilities, then trained to translate such numbers into natural frequencies.", "sample": "160 gynaecologists.", "result": "Before training, most grossly overestimated the chance of cancer, answering 90% or 81%, and only 21% found the best answer (1 in 10). After the training session, 87% understood that 1 in 10 is the best answer.", "status": "replicated", "statusNote": "The direction is supported by a meta-analysis of natural-frequency studies. But this was one before-and-after session with no control group, not a trial.", "href": "https://doi.org/10.1111/j.1539-6053.2008.00033.x"}
```

```viz bars
{"title": "Gynaecologists who found the best answer to the mammography problem (Gigerenzer and colleagues 2007)", "series": ["Share giving the best answer"], "groups": [{"label": "Before training (probabilities)", "values": [21]}, {"label": "After training (natural frequencies)", "values": [87]}], "caption": "160 gynaecologists in one continuing-education session in 2007. A single uncontrolled before-and-after comparison, so treat the size of the jump with some caution."}
```

These were specialists who order and interpret mammograms. Their trouble was not a lack of intelligence or of medical knowledge. It was the format the numbers came in.

## How strong is the evidence for natural frequencies?

You met the first experiments in week 4: Gigerenzer and Hoffrage (1995) found that writing problems as counts instead of probabilities raised correct Bayesian answers from 16% and 28% to 46% and 50%. Since then many studies have tested the idea.

```study
{"who": "McDowell and Jacobs", "year": "2017", "title": "Meta-analysis of the effect of natural frequencies on Bayesian reasoning. Psychological Bulletin", "method": "A meta-analysis: it pooled the results of many earlier studies that compared natural frequencies with probability formats.", "sample": "35 articles containing 226 performance estimates.", "result": "Natural frequencies improved Bayesian reasoning. The size of the benefit varied, and some features made it larger, notably short versions of the problem and visual aids.", "status": "replicated", "statusNote": "The pooled evidence supports the effect. The abstract gives no single headline effect size, so how big the benefit is depends on the task.", "href": "https://doi.org/10.1037/bul0000126"}
```

A short 2000 article in Science by Hoffrage, Lindsey, Hertwig and Gigerenzer made the practical case: most people, experts included, find statistical information hard to combine, and natural frequencies reduce the difficulty considerably, in medicine, law and education alike.

Why do counts help? There are two main explanations. Gigerenzer and Hoffrage argued that the mind is better suited to counting cases than to manipulating conditional probabilities. The rival **nested-sets** account says the benefit comes from making the part-whole structure visible: you can see that the 9 are part of the 98, which are part of the 1,000. On this view, anything that shows that structure, such as an icon array or a tree diagram, should help too. The evidence has not settled which explanation is right.

```myth
Myth: Natural frequencies are just a presentation trick.
Fact: They are a way of presenting data that has substantial evidence behind it across many studies. What is debated is why they work, not whether they help.
```

## Relative and absolute risk

The second format problem in health is about benefits, not tests.

Suppose a treatment cuts your risk of an illness "by 20%". That is the **relative risk** reduction: the change as a share of the starting risk. It might mean that the risk falls from 5 in 1,000 to 4 in 1,000. That change, 1 in 1,000, is the **absolute risk** reduction.

Both numbers are true. But "20%" sounds far bigger than "1 in 1,000", and a relative figure on its own is easy to misread. Try it below, then compare the two presets: both are a 20% cut.

```viz
risk-relative-vs-absolute
```

Gigerenzer and Edwards (2003) argue that both should be reported, so that the reader can see the starting risk as well as the change.

```myth
Myth: Relative risk figures are wrong.
Fact: They are correct, but misleading if given alone. Without the starting risk, you cannot tell whether a 20% cut matters to you.
```

## A real example: the benefits and harms of screening

The same tools apply to the question of whether to be screened at all.

```study
{"who": "Gøtzsche and Jørgensen", "year": "2013", "title": "Screening for breast cancer with mammography. Cochrane Database of Systematic Reviews", "method": "A systematic review of randomised trials of mammography screening, weighing benefits against harms, including overdiagnosis: finding and treating cancers that would never have caused harm.", "sample": "Eight eligible randomised trials with 600,000 women aged 39 to 74.", "result": "All seven trials analysed together gave a relative risk of breast cancer death of 0.81 (0.74 to 0.87). The three trials judged adequately randomised showed no significant reduction at 13 years (0.90, 0.79 to 1.02). The authors' illustration: if screening cuts breast cancer deaths by 15% and overdiagnosis is 30%, then of 2,000 women invited over 10 years, one avoids dying of breast cancer and 10 healthy women are treated unnecessarily.", "status": "disputed", "statusNote": "Other groups disagree with these conclusions. The authors themselves judge breast cancer deaths to be an outcome biased in favour of screening.", "href": "https://doi.org/10.1002/14651858.CD001877.pub5"}
```

Notice how the illustration is written: not "a 15% reduction" but "1 in 2,000 avoids death, 10 in 2,000 are treated unnecessarily". Whatever you conclude about screening, that format lets you see the trade-off. This is educational material, not medical advice: decisions about screening are for you and your doctor.

## Using this

Whenever you meet a health statistic, translate it. Ask: out of how many people? Turn percentages into counts, and turn relative changes into absolute ones. If a test result worries you, ask what share of positive results turn out to be real for someone like you. That single question captures the whole lesson.

```note What researchers still argue about
**Why natural frequencies work.** One camp says minds are built for counting cases; the other says counts simply make the nested sets visible. Studies that show the structure in other ways help decide between them, but the question is open.

**Do the gains last?** Training effects like the gynaecologists' are measured soon after the session. Whether people keep the skill weeks or months later is less clear.

**Does better understanding change decisions?** How much patients use clearer numbers, compared with simply following their doctor's recommendation, is still being studied.
```
