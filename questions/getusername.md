# Get the player username


## Text components

This method only works if you want to display a playername in chat, title, subtitle, actionbar, in a sign or other places where text components are valid (and can be [resolved](https://minecraft.wiki/w/Text_component_format#Component_resolution)). For example, showing the name of the nearest player in the chat. Keep in mind that if no entity matches the selector it will default to an empty string. If multiple entities match the selector it will be displayed as "Player1, Player2, Player3".

```mcfunction
tellraw @a {"selector":"@p"}
```

## Get as string

The above method works well for messages but won't work for all cases (like for example, storing the player name in a storage). 

### Text display

When a text display shows a player name, the value is stored in the `text` field as interpreted text, we can use this to get the player plain username. Keep in mind that the text component does not [keep context](/wiki/questions/commandcontext), so `@s` will default to the text display, even if you run this function `as` the player.

```mcfunction
data modify entity @n[type=text_display] text set value {selector:"@p"}
```

Then we can read the `text` field for the displayname of the player (as text component), which includes player color and team prefixes or suffixes or read the `text.insertion` value, which is the plain playername as a single string or the entity UUID for non-player entities. Keep in mind that if the team prefix or suffix changes, the text component does not update in real time, and you must run the command above again.

```mcfunction
data modify storage example:data username set from entity @n[type=text_display] text.insertion
data modify storage example:data displayname set from entity @n[type=text_display] text
```

### Loot table

The approach consists on summoning an item display and use the `fill_player_head` loot table to insert the player head in the entity. Then we can run any function as a macro with the item display `profile` component. Lastly, we kill the item display since we don't need it anymore.

```mcfunction
# function example:get_username
tag @s add this
execute at @s summon item_display run function example:get_username/item_display
tag @s remove this

# function function example:get_username/item_display
tag @s add this
execute as @a[tag=this] loot replace entity @e[tag=this,type=item_display] container.0 loot example:fill_player_head
function example:get_username/result with entity @e[tag=this,type=item_display] item.components."minecraft:profile"
kill @s

# function example:get_username/result
$say $(name)
```
```json
# loot_table example:fill_player_head
{
  "pools": [
    {
      "rolls": 1,
      "entries": [
        {
          "type": "minecraft:item",
          "name": "player_head",
          "modifier": [
            {
              "type": "minecraft:fill_player_head",
              "entity": "this"
            }
          ]
        }
      ]
    }
  ]
}
```
Before 26.3, `modifier` in item modifiers must be changed to `functions` and `type` to `function`.

For pre-1.20.4 it requires some small changes, since components don't exist and tags are used instead, but the approach is the same.

<details markdown="1">
  <summary>See datapack</summary>

```mcfunction
# function example:get_username
tag @s add this
execute summon item_display run function example:get_username/item_display
tag @s remove this

# function function example:get_username/item_display
tag @s add this
execute as @a[tag=this] loot replace entity @e[tag=this,type=item_display] container.0 loot example:player_head
function example:get_username/result with entity @e[tag=this,type=item_display] item.tag.SkullOwner
kill @s

# function example:get_username/result
$say $(Name)
```
```json
# loot_table example:player_head
{
  "pools": [
    {
      "rolls": 1,
      "entries": [
        {
          "type": "minecraft:item",
          "name": "player_head",
          "functions": [
            {
              "function": "minecraft:fill_player_head",
              "entity": "this"
            }
          ]
        }
      ]
    }
  ]
}
```
</details>