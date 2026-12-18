---
title: "Pingala's Chhandahshastra — Metre, Binary Patterns and the Meru-Prastara"
era: prachin
kab: { start: -200, circa: true }
published: 2026-12-02
author: Akshay Kumar
reviewedBy: AMGR Foundation
kaun: ["Pingala", "Panini", "Halayudha", "Virahanka", "Hemachandra", "Kedara Bhatta"]
kahan: ["India"]
saar: "Pingala's 'Chhandahshastra' is the oldest surviving work on Sanskrit metre, generally dated to about the third–second century BCE. Treating metres as patterns of light (laghu) and heavy (guru) syllables, Pingala devised methods to count all possible patterns and arrange them in order, which correspond to today's binary numbers. The tenth-century commentator Halayudha explained the 'Meru-prastara' on the basis of these sutras, a figure later called Pascal's triangle in Europe. The work shows how deep mathematics emerged in India from the study of poetry."
description: "Pingala's Chhandahshastra (c. 3rd-2nd century BCE) is the oldest surviving work on Sanskrit metre. Its light-heavy patterns match binary numbers."
seoTitle: "Pingala's Chhandahshastra: Metre, Binary, Meru-Prastara"
tags: ["mathematics", "sanskrit", "metre", "vedanga", "binary"]
series: { id: prachin-gyan-aur-kala, order: 9 }
sources:
  - title: "Pingala — Wikipedia"
    url: https://en.wikipedia.org/wiki/Pingala
  - title: "Amba Kulkarni, Recursion and Combinatorial Mathematics in Chandashaastra — arXiv"
    url: https://arxiv.org/abs/math/0703658
  - title: "Binary number (History) — Wikipedia"
    url: https://en.wikipedia.org/wiki/Binary_number
image:
  src: /images/lekh/pingal-chhandshastra.webp
  alt: "A page of a 'Prakrit Pingala' manuscript from the Raghunath Temple collection in Jammu: two stepped triangles of numbers written in boxes on the left and right (1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1 ...), and in the middle a list of three-syllable light-heavy patterns numbered 1 to 8"
  credit: "Image: Manuscript of the 'Prakrit Pingala', Raghunath Temple, Jammu / Wikimedia Commons / Public domain"
quiz:
  - q: "Into which two types did Pingala divide the syllables of a metre?"
    options: ["Vowels and consonants", "Udatta and anudatta", "Hrasva and pluta", "Laghu and guru"]
    answer: 3
  - q: "Which of Pingala's methods finds the serial number of a given pattern?"
    options: ["Uddishta", "Prastara", "Nashta", "Adhvayoga"]
    answer: 0
  - q: "Who was the tenth-century commentator who explained the Meru-prastara in detail?"
    options: ["Aryabhata", "Halayudha", "Bhaskaracharya", "Brahmagupta"]
    answer: 1
didYouKnow:
  - "In Pingala's method for counting metres, the word 'shunya' appears as a marker; this is counted among the early examples of an explicit use of zero in India."
  - "The number sequence (1, 2, 3, 5, 8, 13...) known in Europe by Fibonacci's name had already been written down in India by Virahanka, Gopala and Hemachandra for counting moraic metres, before Fibonacci (1202 CE)."
---

## The Mathematics Behind Poetry

The mantras of the Vedas are in different **metres** — Gayatri, Anushtubh, Trishtubh, Jagati. Knowing the metre was essential for reciting the mantras correctly, so **chhandas** (metre) was counted among the six **Vedangas** (auxiliary sciences of the Veda). The oldest surviving work on this subject is the **Chhandahshastra** of **Pingala**, also called the *Chhandahsutra* or the *Pingala Sutras*.

Very little is known about Pingala. He is generally placed in **about the third–second century BCE**. Some accounts in **tradition** make him the younger brother of the great grammarian **Panini**, and some link him to Patanjali; there is no firm evidence for this.

The Chhandahshastra is in **eight chapters** and is written in a very terse **sutra style** — so terse that it is hard to understand without a commentary. It contains definitions of both Vedic and classical (later Sanskrit poetry) metres. But its final chapter contains something that has amazed even modern mathematicians.

## Laghu and Guru: Just Two Signs

Pingala treated every syllable of a metre as one of two types:

- **Laghu** (light) — a short syllable, such as "ka" or "ki". Today it is shown with a vertical stroke, written here as `|`.
- **Guru** (heavy) — a long syllable, such as "kā" or "kī", or a syllable before a consonant cluster. It is shown with a sign shaped like "S" (the avagraha sign), written here as `S`. A guru is taken to last twice as long as a laghu.

In this way every metre is really a **pattern** of laghu and guru — just as all information in a computer today is made of patterns of 0 and 1. Pingala created eight groups of three syllables each — the **ganas** (ma, ya, ra, sa, ta, ja, bha, na) — so that long metres could be described with short names. Later tradition made up a mnemonic such as "yamātārājabhānasalagā" to remember them.

## Methods to Count All the Patterns

Now the question arises: if one line of a metre has *n* syllables, how many different patterns are possible in all? And in what order should they be written? Pingala gave several methods (pratyayas) for this:

- **Prastara** — a method of writing out all possible patterns as a table in a fixed order.
- **Sankhya** — the total count of patterns. For *n* syllables it is **2ⁿ**. Pingala gave a clever method to compute it, in which the number is repeatedly halved and then the answer is built up by doubling or squaring.
- **Nashta** — if a row of the table is "lost", reconstructing the pattern knowing only its serial number.
- **Uddishta** — the reverse task: given a pattern, finding its serial number.
- Another method tells how many patterns of *n* syllables have exactly *r* light syllables — what today is called "choosing r out of n" (combinations).

For example, three syllables give **8** (2³) patterns. In Pingala's prastara the first row is all-guru (`SSS`) and the last is all-laghu (`|||`). In the image with this article, these same eight patterns can be seen written in the middle, numbered 1 to 8.

## The Similarity with Binary Numbers

This is where Pingala's work meets the modern **binary** number system. If guru is taken as 0 and laghu as 1, and the value of each place grows 1, 2, 4... from left to right, then the serial number of every row in the prastara comes out exactly **one more** than its binary value. For example:

- `SSS` = 000 = 0 → row **1**
- `|SS` = 1 → row **2**
- `S|S` = 2 → row **3**
- `|||` = 1+2+4 = 7 → row **8**

That is, Pingala's counting starts from 1, not 0, and in his patterns the place value increases from left to right (the opposite of today). The nashta and uddishta methods are in effect like converting decimal to binary and binary to decimal. According to the researcher **Amba Kulkarni**, Pingala's methods are **recursive**, while later, around 800 CE, **Kedara Bhatta** gave iterative methods for the same problems.

One caution is necessary: Pingala's aim was not to write numbers but to **organise metres**. He did not invent a "binary number system", but the mathematical structure of his methods is the same as what we call binary today.

## The Meru-Prastara and the Fibonacci Sequence

The Chhandahshastra has a tiny final sutra — "pare pūrṇam". The tenth-century commentator **Halayudha**, explaining it in his commentary *Mritasanjivani*, described the **Meru-prastara** — a stepped triangle of boxes in which each box holds the sum of the two boxes above it:

- 1
- 1 1
- 1 2 1
- 1 3 3 1
- 1 4 6 4 1

The *n*-th row of this triangle tells how many patterns of an *n*-syllable metre have 0, 1, 2... light syllables. In Europe the same triangle became famous in the seventeenth century as **Pascal's triangle**. Historians **disagree** about whether the Meru-prastara was really hidden in Pingala's original sutra or is Halayudha's own interpretation; most scholars have accepted Halayudha's view, but some question it.

Counting moraic metres (in which morae, not syllables, are counted) produced another sequence — 1, 2, 3, 5, 8, 13..., in which every number is the sum of the previous two. It was written down explicitly by **Virahanka**, then by **Gopala** and **Hemachandra** (twelfth century) — before **Fibonacci** of Italy (1202 CE).

## Legacy

Pingala's Chhandahshastra shows how different fields of knowledge were connected in ancient India — the needs of Vedic recitation gave rise to the science of metre, and the science of metre gave rise to combinatorics. In the metrical traditions of Sanskrit, Prakrit and Hindi, the word "Pingala" itself became a synonym for prosody; "Pingala" was even added to the names of many later works, such as the *Prakrit Pingala*, a page of whose manuscript is shown in the image with this article.

Today, when we talk of patterns of 0 and 1 in computers, it is fascinating to remember that more than two thousand years ago an Indian scholar was thinking in almost the same way in order to understand the rhythm of poetry.
