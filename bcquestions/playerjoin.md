# Detect a player joining


## First time
A player that joins a world for the first time is a blank slate, they have no scores, no tags, no advancements, no nothing on them. We can use this to detect the lack of an initialization tag on the player, apply all our actions to them, then give them the tag.

### Tags

```mcfunction
execute as @a[tag=!init] run say I just logged in for the first time!
tag @a[tag=!init] add init
```

### Scores

```mcfunction
execute as @a unless score @s joined matches 1.. run say I just logged in for the first time!
scoreboard players set @a joined 1
```

## Consecutive Time

You can have a fake player count up a score every tick/second, then check whether the player has the same score, if not run whatever you want on them, then set the score to the same score as the fake player. Example with a dummy scoreboard objective called "online":

```mcfunction
scoreboard players add @a online 1
scoreboard players add .total online 1
scoreboard players operation @a online -= .total online
execute as @a[scores={online=..-1}] run say I relogged!
scoreboard players operation @a online = .total online
```

This seems to be working even in singleplayer.   
However, be aware that it will stop working after 3 years of the world being active if you're running it every tick due to integer overflow. If you change it to run every second instead, this system will last you 60 years.

## Both

We can combine both scores method to check if it's not set (and run the on first join command) and then use the same score for the online fakeplayer.

```mcfunction
# In chat
scoreboard objectives add online dummy

# Command block
execute as @a unless score @s online matches 0.. run say I joined for the first time
scoreboard players add @a online 1
scoreboard players add .total online 1
scoreboard players operation @a online -= .total online
execute as @a[scores={online=..-1}] run say I rejoined
scoreboard players operation @a online = .total online
```
