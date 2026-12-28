# Detect a specific item


We are currently limited to detecting the item by name on the ground and by id in the players inventory.

## In the inventory

_Only detecting the item in a players inventory is currently possible with commands._

### since 1.18.20

In the 1.18.20 beta they added the [`hasitem`](https://minecraft.wiki/wiki/Target_selectors#Selecting_targets_by_items) target selector, which allows you to check for specific amounts (as [ranges](/wiki/bcquestions/range)) of specific items in specific amounts in entities inventories. Below are some examples, check the link above for more information.

A player with 5 or more apples in their inventory

```mcfunction
@a[hasitem={item=apple,quantity=5..}]
```

A player with an iron pickaxe in their mainhand

```mcfunction
@a[hasitem={item=iron_pickaxe,location=slot.weapon.mainhand}]
```

A player with a diamond in the first 10 slots of their enderchest

```mcfunction
@a[hasitem={item=diamond,location=slot.enderchest,slot=0..9}]
```

But we can use a `data` of 5, for example, as show in [give a tag to identify the item](/wiki/bcquestions/customitemtag)

for example with the command:

```mcfunction
give @s stick 1 5
```
That can be detected with the `hasitem` agrument too, like this:

```mcfunction
effect @a[hasitem={item=stick,data=5}] speed
```

### before 1.18.20

| 📝 Note |
|---------|
|This information is outaded and it is not useful for the current version of the game|

Using the `clear` command with a max count of 0 will return a successful result if the item is in the players inventory, without actually removing the item, which can be picked up by either a conditional commandblock or a comparator. **You can only do this for 1 player at a time though, as if you use `@a` you have no way of knowing which one of the players has the item in their inventory.**

```mcfunction
clear @p dirt 0 0
# this second command is in a conditional commandblock
execute @p ~ ~ ~ say I've got at least 1 normal dirt in my inventory!
```

_There is a way to detect the item the player is holding using behavior packs, animations and MoLang queries, which is too complicated to explain here. Look at the vanilla player animation controller file for an example._

If you want to know whether the player has more than one item in their inventory, you need to actually remove a single item through the clear command and then use the conditional command to count up a scoreboard score.  

If you then reach the desired amount, the player had the required amount of items in their inventory. If you don't reach it, they didn't have the required amount.  
You can then return the items one by one, one for each one you cleared.

## On the ground

Detecting a specific item on the ground involves using its name.

```mcfunction
@e[type=item,name="Dirt"]
```

**This method is language specific and won't work if your hosting player is not playing in english!** A way to circumvent that problem would be to either rename the item if possible, or to change every language file the game has to make the name of the item the same across all languages, which will require you to include a resourcepack.

| 📝 Note |
|---------|
|You can use a [special item tag](/wiki/bcquestions/customitemtag) to differentiate it from other `Dirt` items, this method consists of changing the name with color codes, which can not be differentiate from the normal name|

```mcfunction
kill @e[type=item, name="§r§Dirt"]
```