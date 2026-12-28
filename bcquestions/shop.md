# How to make a shop


This is a quick guide of how to make a shop where you can buy items with other items or costing a scoreboard value (money or coins).

## Item shop
This method consists of buying items with other items, in this example, you will buy 1 netherite ingot with 5 diamonds.

_Related:_ [Count how much of X item the player has](/wiki/bcquestions/amountitems)

| 📝 Note |
|--------------|
|You can add any command you want to run (for example a playsound) before the last command, but the selector must be the same as the command before|

```mcfunction
# Command blocks
tag @p add buyer.netherite
give @a[tag=buyer.netherite,hasitem={item=diamond,quantity=5..}] netherite_ingot
tellraw @a[tag=buyer.netherite,hasitem={item=diamond,quantity=5..}] {"rawtext":[{"text":"§2You bought a netherite ingot"}]}
tellraw @a[tag=buyer.netherite,hasitem={item=diamond,quantity=..5}] {"rawtext":[{"text":"§3You don't have 5 diamonds"}]}
clear @a[tag=buyer.netherite,hasitem={item=diamond,quantity=5..}] diamond -1 5
tag @a remove buyer.netherite
```

| 📝 Note |
|--------------|
|in order for it to work with NPC, change `@p` and `@a` to `@initiator`|
|_Related: [How to set up a NPC?](/wiki/bcquestions/npc)_|

| 📝 Note |
|--------------|
|It is super important to clear the diamonds in the last step before removing the tag|

### Add more than one items
In this guide we will use just one item, but you can have multiples, but it will require a second tag, that must be added if the player has both items.  
Then when we clear the items, we are going to clear them for the player with that tag.

In this example, we will buy a gold block with 2 emeralds and 5 diamonds. If you are in java, you will need one scoreboard for each item, assuming you already store the items result in each one.

```mcfunction
# Command blocks
tag @p add buyer.example
execute as @a[tag=buyer.example] run tag @s[hasitem=[{item=diamond,quantity=5..},{item=emerald,quantity=2..}]] add buy.example
# Run any tellraw to the player with the tag buy.example
clear @a[tag=buy.example] diamond -1 5
clear @a[tag=buy.example] emerald -1 2
give @a[tag=buy.example] gold_block 1

# And then we remove all the previous used tags
tag @a remove buy.example
tag @a remove buyer.example
```

The number after the item ID is the data value of the item, `-1` means any data value, but you can set a specific one if it's for a custom item. _Related: [give a custom tag to identify an item](/wiki/bcquestions/customitemtag)

## Score shop
This method uses a scoreboard as a currency (such as `coins` for this example) and you can buy items with that currency. In this example, you can buy a `diamond` with 10 `coins`.
You can adjust the items and the prices by editing the command item and quantity.

When the player wants to buy the item, run this commands in order. It can be achieved with a button, an impulse command block and a chain of command blocks behind as an example.
In this example, the currency is a `dummy` scoreboard called `coins`.

```mcfunction
tag @p add buyer.diamond
execute as @p[tag=buyer.diamond] run tag @s[scores={coins=10..}] add buy.diamond
scoreboard players remove @a[tag=buy.diamond] coins 10
tellraw @a[tag=buyer_diamond,tag=!buy.diamond] {"rawtext":{"text":"You need at least 10 coins"}}
tellraw @a[tag=buy.diamond] "You bought a diamond"
tag @a remove buy.diamond
tag @a remove buyer.diamond
```
