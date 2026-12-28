# Check whether the player / an entity is looking at something


_This method describes how to check whether the player / an entity is **looking at something specific / predetermined**, like a specific entity or a specific position! If you're looking for a more general approach, [you'll need to use a raycast](/wiki/questions/raycast)._

## `execute` context

This can actually be achieved in a single command, thanks to the versatility of the `execute` command. We'll use the following subcommands to achieve our goal:

- `as @a at @s` to modify the execution entity and position.  
- `anchored eyes` to move the execution position up to the player's eyes. For it to take effect, you'll need a positioned `^ ^ ^` subcommand at some point after this subcommand (which we have 2 subcommands later). See this related bug [MC-169665](https://bugs.mojang.com/browse/MC-169665).
- `facing <entity / coordinates>` to change the execution rotation to be facing our object / entity of desire  
- `positioned ^ ^ ^1` to move 1 block in the direction of the object  
- `anchored feet` to move the anchor back down to the players feet (due to a bug in the game which would otherwise apply the eye height modification with each position change, which we don't want, as well as to be able to check for the player's existence in the last subcommand, this is not the case in the current version of the game so it can be omitted, see [MC-124140](https://bugs.mojang.com/browse/MC-124140))
- `rotated as @s` to change the execution rotation back to be the same as the executing player
- `positioned ^ ^ ^-1` to move 1 block in the opposite direction of where the player is facing
- `if entity @s[distance=..0.1]` to check whether after this back and forth we've arrived roughly back at the player's position. To increase / decrease the tolerance for what is considered "close enough", change the distance parameter (it needs to be between 0 and 2, because 2 basically means "you can look in the opposite direction and, it's still close enough". So realistically you want to most likely stay well below 1). To calculate the exact viewing cone angle, see below.

So, to bring it all together, the full command is as follows:

```mcfunction
execute as @a at @s anchored eyes facing <entity / coordinates> anchored feet positioned ^ ^ ^1 rotated as @s positioned ^ ^ ^-1 if entity @s[distance=..0.1] run
```

Example 1: looking at the eyes of the closest cow with the tag "target":

```mcfunction
execute as @a at @s anchored eyes facing entity @e[tag=target,limit=1,sort=nearest,type=cow] eyes anchored feet positioned ^ ^ ^1 rotated as @s positioned ^ ^ ^-1 if entity @s[distance=..0.1] run say hello cow!
```

Example 2: looking at the position 10 20 30

```mcfunction
execute as @a at @s anchored eyes facing 10 20 30 anchored feet positioned ^ ^ ^1 rotated as @s positioned ^ ^ ^-1 if entity @s[distance=..0.1] run say hello block
```

To execute commands `as` or `at` the entity, add `at` and include the original target selector used after `facing entity`

## Predicate
There is a predicate that allows us to detect when a player is looking at an entity, it's the one used by the 3 advancements related to the spyglass.

<details markdown="1">
  <summary>See example</summary>

```mcfunction
# function example:tick
execute as @a[predicate=example:looking_cow] run say Hi, cow!
```
```json
# predicate example:looking_cow
{
  "type": "minecraft:entity_properties",
  "entity": "this",
  "predicate": {
    "type_specific": {
      "type": "minecraft:player",
     "looking_at": {
        "type": "minecraft:cow"
      }
    }
  }
}
```
For versions before 26.3 the `type` field is renamed to `condition`.
</details>

## Advancement
This example is the same advancement as the vanilla ones but without any display.
You can find (and edit) the preset in [misode's advancement generator](https://misode.github.io/advancement/?version=1.20.5&preset=adventure/spyglass_at_ghast)

<details markdown="1">
  <summary>See example</summary>

```json
# advancement example:lookat/cow
{
  "criteria": {
    "requirement": {
      "trigger": "minecraft:using_item",
      "conditions": {
        "player": [
          {
            "type": "minecraft:entity_properties",
            "entity": "this",
            "predicate": {
              "type_specific": {
                "type": "minecraft:player",
                "looking_at": {
                  "type": "minecraft:cow"
                }
              }
            }
          }
        ],
        "item": {
          "items": "minecraft:spyglass"
        }
      }
    }
  },
  "rewards": {
    "function": "example:lookat/cow"
  }
}
```
```mcfunction
# function example:lookat/cow
advancement revoke @s only example:lookat/cow
say I am looking at a cow
```
For versions before 26.3 the `type` field in the advancement is renamed to `condition`.
</details>

## Calculate viewing angle

To approximate the distance/radius you want to use based on your viewing angle, you can use the following formula, where `α` is the angle that you want this method to trigger inside of, left and right of the target:

r = 2 &times; sin(&alpha;&frasl;2)  

or, the inverse to calculate what viewing angle a certain radius / distance (`r`) value will give you

&alpha; = sin<sup>-1</sup>(r&frasl;2) &times; 2

_(remember that depending on your calculator, you need to convert from radians to degrees)_.

With the above calculation, the example value of `distance=..0.1` leaves us with roughly a 6° angle by which we can miss the exact target in either direction and still have it considered "close enough".