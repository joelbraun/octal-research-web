---
title: Counting in eights
description: How place value works with eight digits, which fractions come out clean, and a quick test for divisibility by seven.
---

Decimal has ten digits, so each place is worth ten times the one to its right. Octal has eight digits, 0 to 7, so each place is worth eight times the one to its right. Nothing else changes.

The octal number 144 is one sixty-four, four eights and four ones:

| Place | 64 | 8 | 1 |
|---|---|---|---|
| Digit | 1 | 4 | 4 |
| Worth | 64 | 32 | 4 |

That adds up to one hundred.

## Halves stay short

Halving is easy in octal, because eight is itself two doubled twice. A half is 0.4, a quarter is 0.2, and an eighth is 0.1. In decimal the same three fractions take one, two and three places.

A tenth goes the other way. Decimal writes it as 0.1. Octal never finishes: 0.0631463146314, with 6314 repeating forever. A fraction ends in a given base only when its denominator, in lowest terms, is built from the prime factors of that base. Eight has only the factor two.

## Casting out sevens

To check whether a decimal number divides by nine, you add its digits. The same trick works in octal with seven, because every power of eight is one more than a multiple of seven.

Take octal 652. The digits add to thirteen, which is not a multiple of seven, so 652 isn't either. Change the last digit to 3 and they add to fourteen. Octal 653 is 427 in decimal, or 61 sevens.
