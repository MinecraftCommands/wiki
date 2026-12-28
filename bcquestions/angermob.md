# Make a mob attack another specific entity / player


The basic principle for this method is that a mob that can attack will get angry at whoever attacks them. _(some exceptions apply)_

## Using /damage

| ⚠️ Important |
|--------------|
|A lot of entities have a very defined set of other entities they can attack, as defined in their behavior pack. So if the below method doesn't work to anger them, make sure they're actually able to attack the target entity and change the behavior files accordingly!|

Thanks to the introduction of the [`/damage` command](https://minecraft.wiki/wiki/Commands/damage) (in 1.18.10) we can use this command to inflict fake damage from one entity onto another with relative ease:

```mcfunction
/damage <target> <amount> entity_attack entity <source entity>
```

so for example, to make a single wolf attack a player, you can run this command

```mcfunction
/damage @e[type=wolf,c=1] 0 entity_attack entity @p
```
or to make all skeleton skeleton attack a zombie

```mcfunction
/damage @e[type=skeleton] 0 entity_attack entity @e[type=zombie]
```

In this example we're using `0` as the amount of damage, as we just want to pretend to deal damage to the entity, not actually deal any damage.

## Using behaviors

As mentioned above, what entities can and cannot be attacked by another entity is governed by the entities behavior file (in the `minecraft:behavior.nearest_attackable_target` component). For example the skeleton is actively seeking out players, iron golems and baby turtles on land as their targets to attack without provocation. This component can be modified to automatically attack other entities, too.

Here is the relevant component in the vanilla skeleton behavior file (1.17):

<details markdown="1">
  <summary>See skeleton behavior</summary>

```json
  "minecraft:behavior.nearest_attackable_target": {
    "priority": 2,
    "must_see": true,
    "reselect_targets": true,
    "entity_types": [
      {
        "filters": {
          "test": "is_family",
          "subject": "other",
          "value": "player"
        },
        "max_dist": 16
      },
      {
        "filters": {
          "test": "is_family",
          "subject": "other",
          "value": "irongolem"
        },
        "max_dist": 16
      },
      {
        "filters": {
          "all_of": [
            {
              "test": "is_family",
              "subject": "other",
              "value": "baby_turtle"
            },
            {
              "test": "in_water",
              "subject": "other",
              "operator": "!=",
              "value": true
            }
          ]
        },
        "max_dist": 16
      }
    ]
  },
```
</details>