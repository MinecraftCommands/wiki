# Generate a random number


| 📝 Note |
|---------|
|**None of these numbers are truly random**. They are all only "pseudo" random (which means they only feel like they are random to a human, but are using some form of deterministic algorithm behind the scenes) because that's how computers work. They will be referred to "random" generator for simplicity. This likely won't affect your contraption, but it's important to point out|

You can use `scoreboard players random` to get a random number into your scoreboard, the command is the following one:

```mcfunction
scoreboard players random <player: target> <objective: string> <min: int> <max: int>
```

So, for example, from 1 to 10 in a score called `some_score`

```mcfunction
scoreboard players random @p some_score 1 10
```
