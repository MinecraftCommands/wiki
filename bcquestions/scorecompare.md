# Check if a score is equal to, greater than, or less than, another score


## Current method

The [`if score`](https://minecraft.wiki/w/Commands/execute#(if%7Cunless)_score) execute subcommand allows exactly this. The syntax you'll want is:

```mcfunction
execute if score <target> <targetObjective> (<|<=|=|>|>=) <source> <sourceObjective> run <command>
```

For example, to check if the executer's `kills` is greater than their `deaths`:

```mcfunction
execute if score @s kills > @s deaths run say I have more kills than deaths!
```

Or, to check if the nearest player's `money` score is equal to their `cost`:

```mcfunction
execute if score @p money = @p cost run <command>
```

You can also use `matches` to check for a [range](/wiki/bcquestions/range) if you want to always check for a given range and don't want to store that in a different scoreboard:

```mcfunction
execute if score @s diamonds matches 1..4 run say I have somewhere between 1 and 4 diamonds in my inventory.
execute if entity @s[scores={diamonds=1..4}] run say I have somewhere between 1 and 4 diamonds in my inventory.
```

## Old execute

| 📝 Note |
|---------|
|This method is only for versions before 1.19.50, not the current one|

To do this, we must take one score from another, check if the score is now equal to/greater than/less than 0, then add the score back (to restore the first score's original value).

For example, select all players whose `kills` score is greater than their `deaths` score:

1. Take everyone's `deaths` from their `kills`

    ```mcfunction
    execute @a ~ ~ ~ scoreboard players operation @s kills -= @s deaths
    ```

2. Select all players that now have a positive `kills` score (so they had more kills than deaths)
    ```mcfunction
    say @a[score_kills_min=1]
    ```

3. Add everyone's `deaths` back to their `kills`, to restore `kills` original value

    ```mcfunction
    execute @a ~ ~ ~ scoreboard players operation @s kills += @s deaths

    execute if score @p money matches 10.. run say I have 10 money or more.
    ```
