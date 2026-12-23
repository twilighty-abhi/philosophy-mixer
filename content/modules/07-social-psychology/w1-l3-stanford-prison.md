---
title: The Stanford prison experiment critique
minutes: 40
summary: How a 1971 mock-prison study became the textbook proof that "bad situations make good people cruel", and why archive work, a self-selection study and a later prison study have taken most of that story apart.
---

You have probably heard this story. In 1971, a basement at Stanford University was turned into a mock prison. Young men were randomly made "guards" or "prisoners". Within days the guards were abusing the prisoners, and the study had to be stopped early. The lesson, repeated in textbooks and films for fifty years: put ordinary people in a bad situation and they will turn cruel.

Now imagine the guards had been told, before they started, how they were expected to treat the prisoners.

```check
{"id": "hook", "q": "If the guards had been given instructions on how to treat the prisoners, what would that do to the study's famous conclusion?", "options": ["Nothing, the result would still show the power of roles", "It would weaken it, because the cruelty might reflect what they were told and expected to do rather than the role alone", "It would make the conclusion stronger"], "answer": 1, "explain": "The claim was that the role and situation alone produced the cruelty. If the guards were coached, you cannot tell how much came from the role and how much from following the researchers' lead. Archive work suggests this is roughly what happened."}
```

This lesson is about a famous study whose popular version is mostly wrong. The point is not to sneer at it. The point is to learn what to look for, so that you can spot the same problems elsewhere.

## The original study

The psychologist Philip Zimbardo and his colleagues recruited male university students with a newspaper advert. After screening, the volunteers were randomly assigned to be guards or prisoners in a mock prison. A standard summary says 75 men applied and 24 were chosen, but an archival critique counts 11 guards and 11 prisoners, so the exact numbers depend on how stand-bys are counted. Either way, the study involved roughly two dozen people.

It was planned to run for two weeks. It was stopped after six days.

The lesson drawn from it was that roles and situations, not personalities, drive abusive behaviour. It is often summed up as "it is the barrel, not the apples": the container makes the apples go bad.

```study
{"who": "Haney, Banks and Zimbardo", "year": "1973", "title": "Interpersonal dynamics in a simulated prison. International Journal of Criminology and Penology, 1, 69-97", "method": "Male students were screened and randomly assigned to be guards or prisoners in a mock prison. Planned for two weeks.", "sample": "Roughly two dozen men; sources differ on the exact count (24 selected from 75 applicants in one summary, 11 guards and 11 prisoners in an archival critique).", "result": "Reported that guards became abusive and prisoners distressed; the study was stopped after six days.", "status": "disputed", "statusNote": "It cannot be directly replicated, its procedure and reporting have been strongly criticised, and a later conceptual rerun (the BBC Prison Study) found a very different outcome. This citation was confirmed only through later papers that cite it."}
```

## Problem 1: the participants could guess what was wanted

Psychologists use the term **demand characteristics** for cues in a study that tell participants what behaviour the researcher expects. People who pick up those cues may act them out, not because the situation changed them, but because they are being good participants.

In 1975, the researchers Banuazizi and Movahedi tested this directly. They gave 150 college students only a description of the procedure and the recruitment advert. According to a later summary of their paper, 81% correctly guessed what the experimenters were trying to show, and 90% predicted the guards would be oppressive or hostile.

```viz bars
{"title": "Students who only read the advert and the procedure (Banuazizi and Movahedi 1975)", "series": ["Share of 150 students"], "groups": [{"label": "Guessed the hypothesis", "values": [81]}, {"label": "Predicted oppressive guards", "values": [90]}], "caption": "Most people could predict the 'result' before anything happened. These figures are as summarised by Le Texier (2019); the 1975 paper itself was not read for this course."}
```

If nearly everyone can predict the outcome from the advert, then people inside the study probably could too.

```study
{"who": "Banuazizi and Movahedi", "year": "1975", "title": "Interpersonal dynamics in a simulated prison: A methodological analysis. American Psychologist, 30(2), 152-160", "method": "A survey: students read a description of the prison study's procedure and its recruitment advert, then said what they thought the study was about and what would happen.", "sample": "150 college students.", "result": "81% guessed the hypothesis; 90% predicted the guards would be oppressive or hostile (as summarised by Le Texier 2019).", "status": "not-tested", "statusNote": "A single survey, and the figures here come from a secondary summary. No replication was found.", "href": "https://doi.org/10.1037/h0076835"}
```

## Problem 2: the guards were coached

In 2019 the researcher Thibault Le Texier published an analysis of the study's archives, together with interviews with 15 of the participants. His findings strike at the heart of the story.

He reports that the guards received precise instructions about how to treat the prisoners. That Zimbardo himself acted as the prison's "superintendent", guiding the guards. That the guards were not told they were subjects of the study. That the study drew on a student prison exercise run in Zimbardo's class three months earlier. And that participants were almost never fully immersed in their roles.

If this is right, the cruelty was not something that simply emerged from the situation. It was, at least partly, what the guards had been led to believe was their job.

```study
{"who": "Le Texier", "year": "2019", "title": "Debunking the Stanford Prison Experiment. American Psychologist, 74(7), 823-839", "method": "Analysis of the study's archives, plus interviews with participants.", "sample": "Archive material and interviews with 15 participants.", "result": "Guards received precise instructions; Zimbardo guided them as superintendent; guards were not told they were subjects; the study drew on an earlier class exercise; participants were rarely fully immersed in their roles.", "status": "not-tested", "statusNote": "This is archival analysis, not an experiment, so it cannot be replicated in the usual way. Zimbardo disputes the strongest versions of the critique.", "href": "https://doi.org/10.1037/amp0000401"}
```

```myth
Myth: The guards were left alone, and the cruelty came out of them on its own.
Fact: According to the archive evidence, the guards were instructed and monitored, and the lead researcher was himself inside the study as superintendent.
```

## Problem 3: who signs up for a prison study?

The original advert asked for volunteers for a study of prison life. Does that attract a particular kind of person?

```study
{"who": "Carnahan and McFarland", "year": "2007", "title": "Revisiting the Stanford Prison Experiment: Could participant self-selection have led to the cruelty? Personality and Social Psychology Bulletin, 33(5), 603-614", "method": "Two versions of a recruitment advert, one modelled on the original that mentioned prison life and one identical without those words. The researchers compared the personalities of people who answered each.", "sample": "Volunteers who answered the two adverts.", "result": "Those answering the prison-life advert scored higher on aggressiveness, authoritarianism, Machiavellianism, narcissism and social dominance, and lower on empathy and altruism.", "status": "not-tested", "statusNote": "One study. Published comments and a reply exist, and the authors themselves say its implications for the original study are conjecture.", "href": "https://doi.org/10.1177/0146167206292689"}
```

This is **self-selection**: the people in a study differ in a systematic way because of who chooses to volunteer. Random assignment to guard or prisoner does not fix it, because the whole pool may already be unusual.

## Problem 4: what was reported

The most dramatic part of the story is the prisoners' distress, especially one prisoner, number 8612, whose breakdown is usually cited. Le Texier argues that this prisoner had planned to act distressed in order to be released. He also reports that of 11 prisoners, only two showed real signs of a breakdown, though accounts said half had to be released because of their distress.

This point is genuinely disputed. Zimbardo rejects the claim that the breakdown was faked.

Try sorting the claims yourself. Click each card to see what the evidence says.

```viz
spe-claims-board
```

```check
{"id": "problems", "q": "Which problem would remain even if the guards had received no instructions at all?", "options": ["Coaching", "Self-selection: the people who volunteered for a 'prison life' study may already have differed from other people", "None; all the problems depend on the coaching"], "answer": 1, "explain": "Self-selection is about who signed up, so it applies regardless of what happened inside. Demand characteristics would also remain, since the advert itself signalled the expected result."}
```

## The BBC Prison Study

Decades later, the psychologists Reicher and Haslam ran a new prison study with the BBC, broadcast on television. It lasted 8 days. Crucially, the researchers took no leadership role: nobody told the guards how to behave.

The result was very different. The guards failed to identify with their role and were reluctant to use their authority. The prisoners overcame them and set up an egalitarian commune. When the commune proved unsustainable, a committed group pushed for a much harsher hierarchy, and resistance to it weakened.

```study
{"who": "Reicher and Haslam", "year": "2006", "title": "Rethinking the psychology of tyranny: The BBC prison study. British Journal of Social Psychology, 45(1), 1-40", "method": "A mock prison study run for television, with participants assigned to guard and prisoner roles and researchers taking no leadership role.", "sample": "Ran for 8 days. The number of participants could not be confirmed for this course.", "result": "Guards did not identify with their role and were overcome by the prisoners, who set up a commune. When it failed, a group pushed for a draconian hierarchy and resistance weakened.", "status": "not-tested", "statusNote": "A conceptual contrast rather than a replication, and itself small and artificial. Zimbardo has criticised how far it generalises.", "href": "https://doi.org/10.1348/014466605X48998"}
```

Reicher and Haslam's reading is that abuse does not follow automatically from being handed a role. It follows when a group comes to *identify* with an oppressive order, and tyranny becomes acceptable when groups fail. This is closely related to the identification idea, engaged followership, that the previous lesson applied to Milgram.

```myth
Myth: The Stanford prison experiment proved that anyone given power will abuse it.
Fact: The guards appear to have been coached, the participants could probably guess what was wanted, volunteers may have been unusual, and a later study without researcher leadership produced the opposite pattern at first.
```

## What to take from all this

The Stanford study is now most useful as a case study in how not to draw conclusions. It shows four things to look for whenever you hear a dramatic finding:

- **Could participants guess what was wanted?** If so, behaviour may reflect expectations, not the situation.
- **Did the researchers steer the result?** A researcher inside the study is a warning sign.
- **Who volunteered?** A study of "ordinary people" is only as ordinary as its sign-up process.
- **What was left out of the write-up?** Dramatic cases can be selected, and sometimes misread.

None of this means situations do not matter. The Milgram conditions in the last lesson show that they matter a great deal. It means that "the situation alone, regardless of the person" is too simple, and the Stanford study cannot support it.

The study also raised serious ethical problems. Participants went through real distress, and the guards, according to Le Texier, were not even told they were being studied. It is often presented today as a cautionary tale about research ethics as much as about prisons.

Finally, notice how long the original story lasted. It was told in textbooks and films for decades, while the 1975 critique of its demand characteristics was already in print. A dramatic, simple story about human nature can travel much further than the careful objections to it.

```note What researchers still argue about
**Coaching or absorption?** How much of the guards' behaviour came from instruction and how much from genuinely getting caught up in the role? Zimbardo disputes the strongest versions of the critique.

**What the BBC study shows.** Does it show that group identity, not assigned roles, is what matters? It is also small and artificial, and it is one study.

**What textbooks should do.** Many now teach the Stanford study as an example of what not to infer, rather than as evidence about human nature.
```
