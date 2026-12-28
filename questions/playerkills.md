# Detect the player killing entities and players


_Related: [Detect Player Deaths](/wiki/questions/playerdeaths)_

## Scoreboard criteria

Since there is a [scoreboard objective criteria](https://minecraft.wiki/Scoreboard#Criteria) for every entity you can kill in the game, using the format `minecraft.killed:minecraft.<entity>`, where `<entity>` is a valid type of entity.
This method for command blocks cannot check any NBT data, including the tag of the killed mob.

But this can be done using advancement using the [`player_killed_entity`](https://minecraft.wiki/wiki/Advancement/JSON_format#minecraft:player_killed_entity) advancement trigger, if you're using a datapack that looks like this:

# Advancement

```json
{
  "criteria": {
    "requirement": {
      "trigger": "minecraft:player_killed_entity",
      "conditions": {
        "entity": {
          "type": "minecraft:entity_properties",
          "entity": "this",
          "predicate": {
            "minecraft:entity_type": "minecraft:pig",
            "minecraft:entity_tags": {
              "all_of": [
                "example"
              ]
            }
          }
        }
      }
    }
  },
  "rewards": {
    "function": "example:kill_entity"
  }
}
```
<details markdown="1">
  <summary>Before 26.3</summary>

```json
{
  "criteria": {
    "requirement": {
      "trigger": "minecraft:player_killed_entity",
      "conditions": {
        "entity": {
          "type": "minecraft:pig",
          "nbt": "{Tags:[\"example\"]}"
        }
      }
    }
  },
  "rewards": {
    "function": "example:kill_entity"
  }
}
```
</details>


The advancement from above will check if the entity that the player killed has that NBT (so it has the tag `example` in this case); if you don't want to check NBT you can just use:

```json
{
  "criteria": {
    "requirement": {
      "trigger": "minecraft:player_killed_entity",
      "conditions": {
        "entity": {
          "type": "minecraft:entity_properties",
          "entity": "this",
          "predicate": {
            "minecraft:entity_type": "minecraft:pig"
          }
        }
      }
    }
  },
  "rewards": {
    "function": "example:kill_entity"
  }
}
```

<details markdown="1">
  <summary>Before 26.3</summary>

```json
{
  "criteria": {
    "requirement": {
      "trigger": "minecraft:player_killed_entity",
      "conditions": {
        "entity": {
          "type": "minecraft:pig"
        }
      }
    }
  },
  "rewards": {
    "function": "example:kill_entity"
  }
}
```
</details>


When the player kills a pig, they will run the function `example:kill_entity` as it is set as a reward.

```mcfunction
# function example:kill_entity
advancement revoke @s only example:kill_entity
say I killed an entity
```