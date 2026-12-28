# Apply motion to the player


## Use existing libraries

The simplest solution is to not reinvent the wheel and use an existing library:
* [Explosion based player motion](https://modrinth.com/datapack/player_motion)
* [Enchantment based player motion](https://github.com/MulverineX/player_motion)

## Enchantment

In this method, the `apply_impulse` enchantment effect is used, this is used in vanilla by the lunge enchantment on the spear, you can use the vanilla enchantment file for inspiration, but change the slot to be `saddle`.

This method utilizes the fact that changing from spectator to any other gamemode triggers the `location_changed` enchantment effect instantly, and it utilizes the unused saddle slot of the player to equip the item there, which is removed on the same tick.

In this example enchantment, the forward-backwards motion is modified by applying an enchantment, but since enchantments can only be from 0 to 255, and we want to apply backwards motion as well, we will need to add 129 from the value.

For example, the enchantment level 130 actually means a magnitude of 1, and enchantment of 128 means a magnitude of -1 (1 backward). An enchantment level of 129 is 0 magnitude. Keep in mind that higher levels of magnitude (those further from 129) can cause issues with client-server desync.

```json
// enchanment example:apply_impulse
{
  "description": "",
  "supported_items": "minecraft:saddle",
  "weight": 1,
  "max_level": 1,
  "min_cost": {
    "base": 0,
    "per_level_above_first": 0
  },
  "max_cost": {
    "base": 0,
    "per_level_above_first": 0
  },
  "anvil_cost": 0,
  "slots": ["saddle"],
  "effects": {
    "minecraft:location_changed": [
      {
        "effect": {
          "type": "minecraft:apply_impulse",
          "direction": [0,0,1],
          "coordinate_scale": [1,1,1],
          "magnitude": {
            "type": "minecraft:linear",
            "base": -128,
            "per_level_above_first": 1
          }
        }
      }
    ]
  }
}
```

```mcfunction
# function example:apply_motion
execute if entity @s[gamemode=!survival] run return fail

$item replace entity @s saddle with stick[minecraft:equippable={slot:"saddle"},minecraft:enchantments={"example:apply_impulse":$(level)}]

gamemode spectator @s
gamemode survival @s

item replace entity @s saddle with air
```

Example usage (magnitude of 2 forwards because 129+2 = 131):

```mcfunciton
function example:apply_motion {"level":131}
```

You can repeat the same enchantment for other directions (up-down or left-right), just keep in mind that these will be according to the player view direction (like `^ ^ ^`), if you want it to be global motion among the xyz axis you can rotate the player first to `0 0` rotation and then back to their original rotation.

```mcfunction
# function example:apply_motion
execute if entity @s[gamemode=!survival] run return fail
rotate @s 0 0

item replace entity @s saddle with stick[minecraft:equippable={slot:"saddle",equip_sound:"intentionally_empty"},minecraft:enchantments={"example:apply_impulse":$(level)}]

gamemode spectator @s
gamemode survival @s

item replace entity @s saddle with air

rotate @s ~ ~
```

Note: if it plays a sound, change the item command to `{slot:"saddle",equip_sound:"intentionally_empty"}`.

Keep in mind that enchantments require you to leave and rejoin the world or restart the server once you make changes to them.

## Entity collision

You can use invisible invulnerable slimes spawned near the player and use the hitbox to push the player

## Wind charge

This method consists of summoning wind charges near the player with downwards motion so they collide and shoots the player in the direction we want, for example:

```mcfunction
execute at @a positioned ~ ~ ~-0.5 run summon wind_charge {Motion:[0,-10,0]}
```

In this case we are applying motion in X+ (because the wind charge is in X-)

## Explosion

You can use negative explosion creepers to cause knockback without damaging blocks, you can also teleport the player high up in the air, create the explosion there (so it does not interfere with other players) and then teleport back (without resetting their motion), this is the approach the explosion based library uses.