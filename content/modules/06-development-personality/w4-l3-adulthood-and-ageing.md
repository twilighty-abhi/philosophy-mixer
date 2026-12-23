---
title: "Adulthood and ageing: cognition, wellbeing and relationships"
minutes: 40
summary: Does the mind decline after 30, and does happiness bottom out in a midlife crisis? Both claims are half-true, and working out which half teaches you how to read any data about age.
---

Two things "everyone knows" about getting older: your mind starts going downhill after 30, and somewhere in your late forties you hit a midlife slump.

Both claims contain some truth. Both are also misleading in ways that teach a lot about how age is studied. Start with a guess.

```check
{"id": "hook", "q": "A study tests 20-year-olds and 70-year-olds in the same year and finds the 70-year-olds score much lower on a reasoning test. What is the safest conclusion?", "options": ["Reasoning declines by that much as each person ages", "The difference could partly reflect the different eras the two groups grew up in", "Older people were less motivated"], "answer": 1, "explain": "Comparing different people of different ages at one time mixes the effect of age with the effect of generation. The 70-year-olds had different schooling, health care and test experience."}
```

## Two ways to study age, and their traps

There are two basic designs for studying how people change with age.

A **cross-sectional study** compares different people of different ages at one point in time. It is quick and cheap. Its trap is the **cohort effect**: people born in different decades grew up with different schooling, nutrition and technology. A gap between 20-year-olds and 70-year-olds may be partly about generation, not age.

A **longitudinal study** follows the same people over years. That removes the cohort problem, but adds two others. People improve with practice when they take a test again, which is a **practice effect** or retest effect. And people drop out over the years, so the people left at the end may not represent the group that started.

Try the simulation. Both biases are set to moderate values. Move them, then set both to zero.

```viz
ageing-cross-sectional-vs-longitudinal
```

With a cohort effect, the snapshot makes ageing look worse than it is. With a practice effect, the follow-up makes it look better. Neither design gives you the true curve for free.

## No single peak age for the mind

```study
{"who": "Hartshorne and Germine", "year": "2015", "title": "When does cognitive functioning peak? The asynchronous rise and fall of different cognitive abilities across the life span. Psychological Science", "method": "Large online testing of many cognitive tasks, plus a re-analysis of the norms for standard IQ and memory tests.", "sample": "48,537 online participants, plus published test norms.", "result": "Peak ages varied widely. Some abilities peaked around the end of school or early adulthood, others plateaued and declined from the thirties, and others peaked in the forties or later.", "status": "not-tested", "statusNote": "Not directly replicated, though consistent with other cross-sectional data. The sample was online and self-selected, and the design is cross-sectional, with the cohort trap described above.", "href": "https://doi.org/10.1177/0956797614567339"}
```

The lesson is simple: there is no single age at which "the mind" peaks. Different abilities rise and fall on different timetables.

Popular summaries often name the abilities, for example that processing speed peaks early and vocabulary peaks late. The summary of this paper that the course checked does not say which abilities fall in which group, so treat those specific examples as unconfirmed.

A rougher, older way of putting the pattern uses two terms. **Fluid abilities** are reasoning with new problems and mental speed. **Crystallised abilities** are stored knowledge, such as vocabulary and facts. As a rough summary, fluid abilities tend to decline earlier, while crystallised abilities hold up or grow. It is a useful rule of thumb, not an exact law.

```myth
Myth: Your mind declines across the board after 30.
Fact: Different abilities peak at very different ages, from the late teens to the forties or later. Some hold steady or improve well into middle age.
```

## When does decline really begin?

If cross-sectional studies exaggerate decline, perhaps it starts much later than they suggest? Timothy Salthouse argued the opposite.

```study
{"who": "Salthouse", "year": "2009", "title": "When does age-related cognitive decline begin? Neurobiology of Aging", "method": "A review comparing cross-sectional and longitudinal evidence on cognitive ageing.", "sample": "Not applicable: a review.", "result": "Longitudinal studies underestimate early decline because people improve with repeated testing. Once that is allowed for, some decline appears to begin in the twenties and thirties.", "status": "disputed", "statusNote": "Researchers still debate how large and how early this decline is, and how much such small early changes matter in daily life.", "href": "https://doi.org/10.1016/j.neurobiolaging.2008.09.023"}
```

Notice that both traps from the simulation appear in this debate. The question is not only "what does the data show" but "which bias is larger".

## Protecting the ageing brain

In 2020 a commission for *The Lancet* (Livingston and colleagues) listed 12 potentially modifiable risk factors for dementia across the life course. Nine came from its 2017 report: less education early in life; hearing loss, high blood pressure and obesity in midlife; and smoking, depression, physical inactivity, social isolation and diabetes later in life. The 2020 report added excessive alcohol, head injury and air pollution.

It estimated that around 40% of dementias worldwide could, in theory, be prevented or delayed by addressing these factors. Two cautions. That figure is a modelled estimate that assumes the links are causal. And these details come from news summaries of the report, because the course could not open the report itself.

## The paradox of ageing

Here is a puzzle. Many bodily and mental capacities decline with age. Yet older adults often report good emotional wellbeing, sometimes better than younger adults.

Reviews (for example Charles and Carstensen 2010) describe this as adaptation, not a mystery. Older adults tend to get better at regulating emotion and at choosing goals that suit them.

### Socioemotional selectivity theory

Laura Carstensen's **socioemotional selectivity theory** offers one explanation. When time feels open-ended, people invest in gathering information and meeting new people, which pays off in the long run. When time feels limited, people put emotionally meaningful goals first and spend their time with those who matter most.

```study
{"who": "Carstensen, Isaacowitz and Charles", "year": "1999", "title": "Taking time seriously: a theory of socioemotional selectivity. American Psychologist", "method": "A theory paper, supported by experiments that changed how much time people felt they had.", "sample": "Several studies summarised in the paper; sizes not given in its summary.", "result": "When time is perceived as limited, emotional goals take priority. Time perception can be shifted, and when younger people are given a time limit, their goals change in the same direction.", "status": "mixed", "statusNote": "Labelled mixed in the course's research notes. The course did not read a review of how well each prediction has replicated.", "href": "https://doi.org/10.1037/0003-066x.54.3.165"}
```

The key twist is that the driver is *perceived time*, not age. A young person facing a move abroad or a serious illness shows similar priorities.

That changes how to read a common observation: older adults have smaller social networks. On this view, that is often a choice to keep the closest relationships, not a sign of loneliness.

```check
{"id": "sst", "q": "According to socioemotional selectivity theory, a 25-year-old who learns she is moving abroad in a month will most likely:", "options": ["Focus on meeting as many new people as possible", "Spend time with the people she is closest to", "Show no change, because she is young"], "answer": 1, "explain": "The theory says limited perceived time, not age itself, shifts priorities towards emotionally meaningful relationships."}
```

## Is happiness U-shaped?

Many cross-sectional datasets show life satisfaction highest in youth, lowest in midlife and rising again in later life: a **U-shape**.

The biggest test so far is Blanchflower (2021), using data from 145 countries on people under 70, with controls for education, marital status and employment. He reports the U "forcefully confirmed", with the low point around age 50, and says the age of that low point has risen over time in Europe and the USA. One weakness he notes: data following the same people over time were largely unavailable.

That weakness is the core of the critique by Galambos and colleagues (2020). Cross-sectional studies cannot show change within a person. Cross-sectional and longitudinal evidence for the U is mixed. And when older adults look back, they often remember midlife as one of the *better* periods of their lives.

There is a further twist: "happiness" is not one thing.

```study
{"who": "Stone, Schwartz, Broderick and Deaton", "year": "2010", "title": "A snapshot of the age distribution of psychological well-being in the United States. PNAS", "method": "A one-time telephone survey in 2008, measuring overall wellbeing and several everyday emotions.", "sample": "340,847 people in the United States.", "result": "Overall wellbeing and positive feelings were generally U-shaped, rising after about 50. Stress and anger fell steeply from the early twenties. Worry stayed high through middle age, then fell. Sadness was essentially flat. Men and women had similar profiles.", "status": "mixed", "statusNote": "The U appears across 145 countries in Blanchflower (2021), but Galambos and colleagues (2020) question how robust it is. This study is cross-sectional.", "href": "https://doi.org/10.1073/pnas.1003744107"}
```

Click through the measures to see how different the shapes are.

```viz
ageing-wellbeing-by-measure
```

```myth
Myth: Everyone has a midlife crisis.
Fact: The midlife dip comes mainly from cross-sectional averages, and its robustness is debated. An average dip in a snapshot of different people is not evidence that a typical person goes through a crisis.
```

```myth
Myth: Older people are less happy and less social.
Fact: Many older adults report good emotional wellbeing, with less stress and anger than younger adults. Their social circles are smaller, but socioemotional selectivity theory suggests this often reflects choosing closer relationships.
```

## Relationships and a good old age

You may have heard that the quality of close relationships is one of the strongest predictors of a healthy, happy later life. That claim is often attributed to the Harvard Study of Adult Development, popularised in the 2023 book *The Good Life* by Waldinger and Schulz.

Hold it with some caution. The course confirmed that the book exists but did not read a primary report of the study. And findings like these are observational, from particular samples: they show which things go together, not what causes what.

## Reading age data

The habits from this lesson travel well. Ask what design produced the claim: snapshot or follow-up. Ask which bias that design is prone to: cohort or practice and dropout. And ask what exactly was measured, because "wellbeing" and "the mind" each hide several different curves.

```note What researchers still argue about
**Is the U-shape real within people?** Or is it partly a product of comparing different generations at one time?

**When does cognitive decline begin, and does early decline matter?** Salthouse's argument for early decline is debated.

**How much can lifestyle protect?** The 40% dementia estimate is modelled and assumes the risk factors are causes.

**Do the findings generalise?** Much of this work comes from Western, educated, rich societies.
```
