# Detect a player joining


For this, we'll have to differentiate between players joining for the first time and players *re*joining the world for the Nth time, as the approaches are slightly different.

## First time
A player that joins a world for the first time is a blank slate, they have no scores, no tags, no advancements, no nothing on them. We can use this to detect the lack of an initialization tag on the player, apply all our actions to them, then give them the tag.

### Tags

```mcfunction
execute as @a[tag=!init] run tellraw @a [{"selector":"@s"}," just logged in for the first time!"]
tag @a[tag=!init] add init
```

### Scores

```mcfunction
execute as @a unless score @s joined matches 0.. run tellraw @a [{"selector":"@s"}," just logged in for the first time!"]
scoreboard players set @a joined 1
```

You can use `execute store` to instatly set the score without any additional commands

```mcfunction
execute as @a unless score @s joined matches 0.. store success score @s joined run tellraw @a [{"selector":"@s"}," just logged in for the first time!"]
```

### Advancements
Another way to do this is using an advancement in a datapack, this advancement will be granted every tick, so new players (that don't have this advancement) will receive it and will run the function specified in the reward.

```json
# advancement example:first_join
{
 "criteria": {
   "requirement": {
     "trigger": "minecraft:tick"
   }
 },
 "rewards": {
   "function": "example:first_join"
 }
}
```
```mcfunction
# function example:first_join
tellraw @a [{"selector":"@s"}," just logged in for the first time!"]
```

## Consecutive Time
 
You can set up an objective of type `minecraft.custom:minecraft.leave_game`, which will count up the moment a player leaves the server, which you can then detect the moment they come back, because, even if the score has been updated, the player is not online, and we can't target it with `@a[scores={leave=1}]`.  
Assuming you called the objective `leave`, it could look like this:  

```mcfunction
execute as @a[scores={leave=1..}] run tellraw @a [{"selector":"@s"}," just came back to us!"]
scoreboard players reset @a[scores={leave=1..}] leave
```

| 📝 Note |
|---------|
|This method counts exits from the game, but not joins to the server, because the score increases when the player leaves, but since you cannot target an offline player using the target selector, we cannot check that the score has been changed and this can only be done when the player joins the server again|

## Both

We can combine these two if you want the same thing to happen in both cases. The easiest here would of course be a function that's just run in both cases, but it'd be similarly easy to remove the tag from anyone with the score so you don't need to do everything twice but instead just need one additional command:

```mcfunction
tag @a[scores={leave=1..}] remove init
execute as @a[tag=!init] run say I relogged!
tag @a[tag=!init] add init
scoreboard players set @a[scores={leave=1..}] leave 0
```

But it can be simplified to only 2 commands (and one for creating the scoreboard).
First we detect if the player has no set score (so they are a new player) and we store the success of the tellraw. The score is now set to 1 (from no score at all), because the tellraw always succeeds.
Then if the value is not 1 (so it is 2, so they left the game) we will store the success of another tellraw command in the scoreboard, because it is the success it will set it to 1.

```mcfunction
# In chat
scoreboard objectives add leave custom:leave_game

# command blocks
execute as @a unless score @s leave = @s leave store success score @s leave run tellraw @a [{"selector":"@s"}," just logged in for the first time!"]
execute as @a unless score @s leave matches 1 store success score @s leave run tellraw @a [{"selector":"@s"}," just came back to us!"]
```