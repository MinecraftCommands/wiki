# Item Click Detection


## Snowball

Using a snowball produces an entity near the player that can be targeted.

```mcfunction
execute as @e[type=snowball] at @s as @p run say I shot a snowball
```

You can pair this with other target selectors to only execute if the nearest player has a tag or is holding a snowball with a specific data value.

Keep in mind that it can cause inaccurate checks if two players are near the fishing hook.

## Fishing rod

Casting a fishing rod produces an entity near the player that can be targeted.

```mcfunction
execute as @e[type=fishing_hook] at @s as @p run say I casted a fishing rod
```

Keep in mind that it can cause inaccurate checks if two players are near the fishing hook.

## Armor equipment

When the player right-clicks armor, this gets equipped on the armor slot, we can use `hasitem` to [detect the item](/wiki/bcquestions/detectitem) on the desired slot. For example, using a diamond helmet with 5 of data value:

```mcfunction
# Give item
give @s diamond_helmet 1 5

# Check item
execute as @a[hasitem={item=diamond_helmet,location=slot.armor.head,data=5}] run say used item
execute as @a[hasitem={item=diamond_helmet,location=slot.armor.head,data=5}] run give @s diamond_helmet 1 5
execute as @a[hasitem={item=diamond_helmet,location=slot.armor.head,data=5}] run replaceitem entity @s slot.armor.head with air
```

## Bundles

Using a bundle will take the first item that has. Because it will spawn an entity, we can target it. You will need [a complex method](/wiki/bcquestions/giveitembedrock) to be able to give a bundle with a renamed item inside, in this example the item is called `right_click` (so we can distinguish it from other items) and we are going to use the structure method to give the item.

```mcfunction
execute at @e[type=item, name="right click"] run tag @p add right_click

replaceitem entity @a[tag=right_click] slot.weapon.mainhand 0 air

execute at @a[tag=right_click] run structure load right_click_bundle ~ ~ ~

execute as @a[tag=right_click] run say Right Click

kill @e[type=item, name="right click"]

tag @a[tag=right_click] remove right_click
```
