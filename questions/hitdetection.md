# Detect when a player hit an entity


## Advancement

Since advancements have a `player_hurt_entity` criteria, this can be used to reward a function, which allows running commands

```json
// advancement example:player_hurt_entity
{
  "criteria": {
    "criteria": {
      "trigger": "minecraft:player_hurt_entity"
    }
  },
  "rewards": {
    "function": "example:player_hurt_entity"
  }
}
```
```mcfunction
# function example:player_hurt_entity
advancement revoke @s only example:player_hurt_entity
say I hit an entity
```

This also has the advantage that we can use entity predicates to check for conditions on the attacker, the target entity or damage type, for example, to detect when the player hits an entity with a specific tag:

```json
{
  "criteria": {
    "criteria": {
      "trigger": "minecraft:player_hurt_entity",
      "conditions": {
        "entity": {
          "type": "minecraft:entity_properties",
          "entity": "this",
          "predicate": {
            "minecraft:entity_tags": {
              "all_of": [
                "example_entity_tag"
              ]
            }
          }
        }
      }
    }
  },
  "rewards": {
    "function": "example:player_hurt_entity"
  }
}
```

Keep in mind that using this method, we can only check for a player attacker.

## Enchantment

Note: enchantments can't be used in realms

We can use the `post_attack` effect to run a command when any entity attacks another entity, not only limited to player attackers.

```json
// advancement example:hit_detection
{
  "description": "",
  "supported_items": "#minecraft:swords",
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
  "slots": [
    "mainhand"
  ],
  "effects": {
    "minecraft:post_attack": [
      {
        "effect": {
          "type": "minecraft:run_function",
          "function": "example:hit_detection"
        },
        "enchanted": "attacker",
        "affected": "victim"
      }
    ]
  }
}
```

You can change `affected` to choose which entity runs the function, `victim` refers to the entity that received the damage and `attacker` is the entity that attacked. In this case the function `example:hit_detection` will be run when the entity is attacked.

Furthermore, it is recommended to add this enchantment into the curse enchantment tag, so a grindstone can not remove it:

```json
// enchantment_tag minecraft:curse
{
  "values": [
    {
      "id": "example:hit_detection",
      "required": false
    }
  ]
}
```

Since it can still be removed by repairing with another item with the same ID, it is recommended to remove the `max_damage` component too.

![Repairing items losing the enchantment](/wiki/assets/images/hitdetection2.png)

To get the item with the enchantment, use this command:

```mcfunction
give @s stick[enchantments={"example:hit_detection":1},!max_damage]
```

## Score

Without a datapack, you can use the scoreboard `damage_dealt` to detect when the player deals damage:

```mcfunction
# In chat
scoreboard objectives add damage_dealt custom:damage_dealt

# Command block
execute as @a[scoes={damage_dealt=1..}] run say I hit an entity
scoreboard players reset @a damage_dealt
```