---
title: One digit, eight corners
description: Three binary choices give eight outcomes. Drawn as a cube, they show why octal and binary convert so easily.
---

Take three questions that can each be answered yes or no. There are two answers to the first, two to the second and two to the third, so there are eight ways to answer them all.

Now give each question a direction in space. The first moves you up or leaves you down. The second moves you back or leaves you in front. The third moves you right or leaves you at the left. The eight sets of answers are the eight corners of a cube.

Score the questions 4, 2 and 1, and add up the ones answered yes. Every corner gets a different total, from 0 to 7. Those are the octal digits.

## Neighbours differ by one answer

An edge of the cube joins two corners that differ in a single answer. Corner 5 is 4 + 1, so its neighbours are 1, 7 and 4: drop the four, add the two, or drop the one.

The corner diagonally opposite has every answer reversed. Opposite corners always add up to 7.

## Converting without arithmetic

Since one octal digit is exactly three binary digits, you can convert between the two by reading in groups of three from the right:

| Binary | 110 | 101 | 001 |
|---|---|---|---|
| Octal | 6 | 5 | 1 |

Binary 110101001 is octal 651. Each group is a separate corner on a separate cube, and no group affects another. Decimal has no such shortcut, because ten is not a power of two.
