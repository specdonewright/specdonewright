# Faster archive when several changes close together

Archiving costs too much time when several changes finish close together: done one after another, each archive has
taken ten to fifteen minutes.

Two ways to cut it:

- one run that archives several changes;
- a lighter documentation check for a small change.

To settle:

- The gate allows one change per pull request. Does one run open several pull requests, or does that rule change?
- What may a lighter check leave out without letting the docs go stale or contradict each other?
- Where does the time go now? Measure it before choosing.
