---
title: Bias in experiments: demand, expectancy and the Hawthorne effect
minutes: 40
summary: An experiment is a social situation, and the people in it, on both sides, bring hopes and guesses that can bend the results. This lesson covers how that happens, how blinding guards against it, and what became of the famous Hawthorne effect.
---

A horse named Clever Hans once seemed able to do arithmetic. Ask him a sum, and he would tap out the answer with his hoof. He was not doing sums. He was reading tiny, unintended cues from the person asking.

Nobody was cheating. The questioners did not know they were signalling.

```check
{"id": "hook", "q": "If Clever Hans was reading cues from his questioner, what test would expose it best?", "options": ["Ask him harder sums", "Have a questioner who does not know the answer ask the question", "Ask the question in a quieter room"], "answer": 1, "explain": "If the person asking does not know the answer, they cannot give it away, even by accident. If the horse's accuracy collapses, the cues were doing the work. That is the logic of blinding."}
```

Experiments on people have the same problem, and from both sides. Participants guess what is wanted. Researchers hope for a result. Either can change what happens.

## Participants who try to help

In 1962 Orne argued that a psychology experiment is a social situation. People who agree to take part usually want to be a "good subject". They try to work out what the study is about, and then, consciously or not, they act in ways that fit.

The cues in a study that hint at its purpose are called **demand characteristics**. If a researcher asks you to rate your mood before and after watching a "calming" video, you might report feeling calmer partly because you can tell that is the point.

```study
{"who": "Orne", "year": "1962", "title": "On the social psychology of the psychological experiment: with particular reference to demand characteristics and their implications. American Psychologist, 17(11), 776-783", "method": "A conceptual paper with illustrative experiments, arguing that participants actively interpret a study and respond to its cues.", "sample": "Various illustrative studies; not a single sample.", "result": "Participants form guesses about the hypothesis and tend to behave as 'good subjects', so an apparent effect may reflect compliance with perceived expectations rather than the variable being manipulated.", "status": "not-tested", "statusNote": "There is no entry for this paper in the replication records used for this course, so its status was not assessed here. Its publication details were checked.", "href": "https://doi.org/10.1037/h0043424"}
```

The danger is that the "effect" in such a study is not caused by the manipulation at all. It is caused by people doing what they think they are supposed to do.

## Researchers who see what they hope to see

The other side of the experiment is the researcher. An **experimenter expectancy effect** happens when a researcher's hopes subtly change how they treat participants, how they record data or how they analyse it.

```study
{"who": "Rosenthal and Fode", "year": "1963", "title": "The effect of experimenter bias on the performance of the albino rat. Behavioral Science, 8(3), 183-189", "method": "Student experimenters each trained rats in a maze for five days. They were told their rats had been bred to be 'maze-bright' or 'maze-dull'. In fact the labels were assigned at random.", "sample": "12 student experimenters, each with 5 rats.", "result": "Rats labelled 'bright' performed better, significantly so on days 1, 4 and 5 and overall (combined one-tailed p = .01). A research assistant who knew the labels were fake, and simply tried to get good performance, did better still.", "status": "not-tested", "statusNote": "There is no entry in the replication records used for this course. One secondary source claims it has never been replicated; that was not checked.", "href": "https://doi.org/10.1002/bs.3830080302"}
```

The rats were the same. The only thing that differed was what the students believed about them. Somehow the belief leaked into the result; exactly how was debated.

That is one small study, with a small number of experimenters, and its exact size and mechanism were debated. But the core idea, that the person running a study is part of the study, is now built into how experiments are designed.

## Does it work in classrooms?

The same idea was taken into schools. Rosenthal and Jacobson's "Pygmalion" study, published in 1968, claimed that when teachers were told certain pupils were about to "bloom", those pupils showed bigger gains in IQ. The idea that teachers' beliefs create pupils' futures became famous.

```study
{"who": "Jussim and Harber", "year": "2005", "title": "Teacher expectations and self-fulfilling prophecies: knowns and unknowns, resolved and unresolved controversies. Personality and Social Psychology Review, 9(2), 131-155", "method": "A review of about 35 years of research on teacher expectations.", "sample": "Many studies reviewed; not a single sample.", "result": "As summarised from the abstract: teacher expectations predict pupils' outcomes largely because they are accurate, not because they cause them. Self-fulfilling prophecies are typically small and do not build up over time. Larger effects may occur for stigmatised groups. Effects on IQ remain unresolved.", "status": "mixed", "statusNote": "The replication records list the Pygmalion effect as mixed, and note that the original IQ effect from Rosenthal and Jacobson is listed as not replicated.", "href": "https://doi.org/10.1207/s15327957pspr0902_3"}
```

So expectancy effects in classrooms are real but generally small. The strong version, that a teacher's belief largely determines a pupil's success, does not hold.

```myth
Myth: The Pygmalion study proved that teachers' expectations decide how well pupils do.
Fact: Teacher expectancy effects exist but are generally small, and teachers' expectations are largely accurate. The original IQ result is listed as not replicated.
```

## The fix: who knows what

The main defence against both kinds of bias is to control who knows what. If nobody involved knows which condition a person is in, nobody's hopes can line up with the conditions, and the bias has nothing to grip.

- **Single-blind:** participants do not know which condition they are in.
- **Double-blind:** neither the participants nor the people running the study or scoring the outcomes know who is in which condition.
- **Placebo control:** the comparison group gets an inactive treatment that looks just like the real one, such as a sugar pill. That separates the effect of the treatment from the effect of expecting a treatment.

Why blind the scorers as well as the participants? Because many outcomes involve judgement: rating how anxious someone looks, deciding whether an answer counts as correct, timing a run by hand. A scorer who knows the condition can nudge those judgements without meaning to, which is one way the rat students' beliefs could have leaked in.

Other tools help too: standard scripts so every participant hears the same words, computerised delivery so no human can drift, objective measures such as reaction times, a preregistered analysis plan, and, where it is ethical, a cover story so participants cannot easily guess the hypothesis.

See what blinding does in the model below. Start with the true effect at zero.

```viz
blinding-bias-simulator
```

```myth
Myth: Blinding means keeping people in the dark for ever.
Fact: Blinding lasts only while the study runs. Afterwards participants are debriefed and told what the study was about and which condition they were in.
```

## Four ways an experiment can fail

It helps to sort the ways a study can go wrong into four kinds of validity. The idea of internal and external validity is usually traced to Campbell (1957), with the others added in later work and textbooks.

- **Internal validity:** did the manipulation really cause the outcome? Confounds and expectancy effects threaten it.
- **External validity:** will the result generalise to other people, settings and times?
- **Construct validity:** do the manipulation and the measure really represent the concepts the study claims to be about?
- **Statistical conclusion validity:** are the statistics sound, and was the study big enough to detect the effect?

These trade off. A tightly controlled laboratory study can have strong internal validity and weak external validity, because the setting is so unlike real life. A study in a real classroom or workplace gains realism, but it is harder to keep everything else equal and harder to keep people blind.

No study scores perfectly on all four. The useful habit is to ask which one is weakest in the study in front of you, because that is where its conclusion is most likely to break. Practise telling them apart.

```viz
validity-type-spotter
```

## The Hawthorne effect, revisited

You may have heard of the **Hawthorne effect**: the idea that people change their behaviour simply because they know they are being observed. It is named after experiments in the 1920s and 1930s at the Western Electric Hawthorne Works, a factory near Chicago. The story goes that researchers changed the lighting, and whatever change they made, output seemed to go up. The workers, it seemed, were responding to the attention.

```study
{"who": "Levitt and List", "year": "2011", "title": "Was there really a Hawthorne effect at the Hawthorne plant? An analysis of the original illumination experiments. American Economic Journal: Applied Economics, 3(1), 224-238", "method": "The authors found the original lighting-experiment data, long thought destroyed and never formally analysed, and analysed it.", "sample": "The original factory output records from the illumination experiments.", "result": "As summarised from the abstract: the commonly told descriptions of striking patterns in the data turn out to be entirely fictional. There are more subtle signs of possible Hawthorne effects.", "status": "disputed", "statusNote": "The replication records list the Hawthorne effect as disputed. The paper's full text is behind a paywall; this summary comes from its abstract.", "href": "https://doi.org/10.1257/app.3.1.224"}
```

So the classic story, as usually told, does not match the original data. The story spread for decades, much as the Phineas Gage story did, while the data themselves were thought lost and had never been formally analysed. That does not mean being watched never changes behaviour. **Reactivity**, people acting differently under observation, may well be real in some settings. But the famous factory experiment is a shaky foundation for it.

```myth
Myth: People change whenever they are watched, so psychology experiments are useless.
Fact: Reactivity varies from setting to setting, and it is not all-or-nothing. Well-designed studies reduce it with blinding, believable comparison groups and measures people cannot easily fake.
```

```check
{"id": "hawthorne", "q": "What is the fairest summary of the Hawthorne effect today?", "options": ["It is one of the best-established effects in psychology", "The famous lighting data do not show the striking pattern usually described, though reactivity may be real in some settings", "It has been proved that observation never changes behaviour"], "answer": 1, "explain": "Levitt and List found the dramatic patterns in the retellings were not in the original data, while noting subtler possible effects. 'Disputed' is the honest label."}
```

## Reading a study with this in mind

For any experiment, ask: **who knew what, and when?**

- Could participants guess the hypothesis?
- Did the people running the study or scoring outcomes know who was in which group?
- Was there a placebo or other believable comparison?
- Which of the four validities is weakest here?

```note What researchers still argue about
**How big are these biases today?** The size of expectancy and demand effects in modern studies, especially online ones where no experimenter is in the room, is still debated.

**Should "Hawthorne effect" be retired?** Researchers disagree on whether the term is still useful shorthand for reactivity, or a myth that should be dropped.

**Control versus realism.** Researchers disagree on how far field experiments can gain real-world relevance without losing the control that makes causal claims possible.
```
