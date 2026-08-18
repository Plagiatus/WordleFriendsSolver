_Yes I know I'm 4 years late to the wordle hype, but who am I to judge what my brain decides to think about on any given day._

> Don't use this to cheat at wordle. It kinda takes the fun out of it if you're using a tool like this. I've just spotted a pattern and wanted to see if this is something that actually helped with the solution or not. I've only used it _after_ I figured out the solution myself. 

# Solve Worldle With The Help Of Your Friends

No, obviously not by asking them for the solution, silly! By analyzing their (anonymous) answers and deducting information out of them!

## The Idea
I realized recently when playing wordle with my friends, that a result like this

⬛⬛🟨⬛⬛  
🟩🟨🟩🟨🟩    
🟩🟩🟩🟩🟩  

or this

⬛🟩⬛🟨⬛  
🟨🟨🟨⬛⬛  
🟩🟩🟩⬛⬛  
🟩🟩🟩⬛⬛  
🟩🟩🟩⬛⬛  
🟩🟩🟩⬛⬛  

told me some information about the word that could limit the pool of possible answers, potentially by a lot.  
In the first example, it meant that the word has to be a word that has an equivalant word with just the 2nd and 4th letters swapped, which should be fairly rare.  
In the second example it means that there are at least 4 words that start with the same three letters in the same order but share none of the last two - assuming our friend didn't just play the same word 4 times.

So I wrote [a program](analyser.ts) that analyzed [all known allowed solutions](answers.txt) (~2.3k) and [all known allowed guesses](guesses.txt) (~14.8k) for these patterns and stored the results into [one big json file](combinations.json) that, for every valid solution, stores all the existing patterns other words can produce.

### Less useful than I had anticipated

And it turns out, it does help, but generally less so than I had imagined. I've tested it over the course of the past few days and while it generally limited the pool of available words down a bit, it rarely resulted in a super limited list, I guess there is just not enough uniqueness to most word combinations.  
The first example from above actually results in one of the biggest reductions from a single friends solution, reducing the possible answers down to 208 (almost a 91% reduction!), while the second example only limits the pool to ~1400 words, which is still a very cool 40% reduction, but that still leaves us with a lot to check manually.

> We could do some more advanced deductions in the second case if we assume that our friend is smart enough to not only not use the same word 4 times, but to also swap both last letters every time (so they don't try `basil` after `basic` came out 🟩🟩🟩⬛⬛) or in general never uses letters they know aren't included again, which should allow us to filter out a bunch more words, but I couldn't be bothered and will leave that as an exercise to the reader.

### More Data!

Of course, we can source more information from more friends if we have more people that are playing the same wordle of that day, and that helps a bit. However this system mainly shined by combining it with one of those standard 5 letter word finders that cropped up all over the internet. Actual letter information is still the best info we have to reduce the amount of possible words, so I added one of those as a second step to the calculations. And with that, I was generally able to deduce the word in 4 or less steps (anecdotal and manual, I did not run any actual tests on this and I didn't calculate the next best guess).

### Results

It's still less useful than I hoped for, but it does improve the standard wordle solver helpers a bit. I could imagine if you'd take it a few steps further and make some assumptions about your friends, it could get even better. For now it's a nice toy to play around with for me.

### Next Steps?

I think I'm done with this for now, if I'm feeling like it I might turn this from a nerd friendly commandline program into a normal user friendly website at some point, who knows.

But one could reasonably imagine taking this a few steps further:

- Based on the still remaining possible words, find the best possible guess that hopefully eliminates most remaining words
- Assume your friends are playing smart and don't reuse any already discarded letters. That would probably entail splitting possible patterns per round of guesses, massively increasing the decision tree and probably requiring a different way of storing the results of the analysis than what I did in combinations.json (which is already over 4MB). It would also mean that it's now important which attempts belong to which friend in what order.
- Actually run some bigger tests on the effectiveness of this method versus simpler approaches to be able to put some sort of number onto this algorithm.

_Who knows maybe someday my brain will decide it wants to try that, until then everyone can feel free to try it themselves. Please let me know how it worked out if you do, though._

## How to use:
> ⚠ This program was created for fun, as a challenge for myself. As such it's not necessarily user friendly and will just crash or produce nonsense if you don't provide the correct input arguments.

You'll just need the `solver.js` and the `combinations.json` files (in the same folder) and a node environment to run the solver through the commandline:

```
node solver.js <correct letters> <valid letters> <invalid letters> [...other peoples attempts]
```


|argument|description|example inputs|
|-|-|-|
|correct letters|Letters you know are correct, in their correct places (green). Replace unknowns with `-`. Needs to be at least 1 letter long.| `-`, `a-s`, `c---h`, `---p`, `-a`|
|valid letters|Letters you know are in the word, but don't know their position yet (yellow). If you don't know any, use `-`.| `-`, `as`, `shrac`|
|invalid letters|Letters you know are not in the word (gray), in any order. If you don't know any, use `-`.|`-`, `egindy`|
|other attempts|This is where the actual new stuff comes in. You enter all your friends guesses in the format `i` for incorrect (gray), `v` for valid (yellow), `c` for correct (green). Must be 5 letters long, spaces between individual attempts. Add a number in the back if one friend got the same result more than once, e.g. `cccii4` (example 2 from above).|`cvcvc iivii`, `icivi vvvii cccii4`|

### Examples
Example 1 from above:
```
node solver.js - - - iivii cvcvc
```

Example 2 from above:
```
node solver.js - - - icivi vvvii cccii4
```

Assuming Example 1 and 2 were for the same wordle from two different players:
```
node solver.js - - - iivii cvcvc icivi vvvii cccii4
```
(we're down to ~160 possible words now)

Now we assume you've tried "range" and it came back ⬛🟩🟨⬛⬛, you'd enter it like this:
```
node solver.js -a n rge iivii cvcvc icivi vvvii cccii4
```
or alternatively like this (I find this easier to read at a glance and less confusing if you're used to command line arguments)
```
node solver.js -a--- n rge iivii cvcvc icivi vvvii cccii4
```
(at this point there are only 2 possible words left, giving you a 50:50 chance to get it in two guesses 😉)