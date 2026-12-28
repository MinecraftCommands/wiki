# Check if there are exactly X players (or entities) matching a selector?


For example, you want to check if a team has exactly 2 players. 

| 📝 Note |
|---------|
|if a selector such as `@a[tag=red]` selects `Alice, Bob, Carol, Dave`, then `@a[tag=red,c=2]` will select `Alice, Bob` and run the command on those players. `c=2` does not mean *"only run if there are 2 players"*, but rather *"limit the players selected to at most 2"*.|

A command will still run (and potentially succeed once) even if `@a[tag=red,c=2]` only finds one player, and succeeding once is all that is needed for conditional blocks coming off of the command block to run.

This method uses the fact that `as` can multiply the number of entities. The command `execute as @e run say Hi`, will run the command once per entity. The easiest way to do this is to have the found entities count up the score of a [fake player](/wiki/bcquestions/fakeplayer).

Using a dummy scoreboard objective named `result` and a fakeplayer `.counter`, we can count how many players there are with the tag red:

```mcfunction
scoreboard players set .counter result 0
execute as @a[tag=red] run scoreboard players add .counter result 1
execute if score .counter matches 2 run say there are exactly 2 people on the red team
```

You can also use [ranges](/wiki/bcquestions/ranges)

```mcfunction
execute if score .counter matches 2.. run say there are 2 or more people on the red team
execute if score .counter matches ..2 run say there are 2 or less people on the red team
execute if score .counter matches 2..9 run say there are between 2 and 9 people on the red team
```
## Comparator

You can use a comparator with the `/testfor` command, the output, in signal strength, is the same as the number of online players.
