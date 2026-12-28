# Make a mob attack another specific entity / player


The basic principle for this method is that a mob that can attack will get angry at whoever attacks them. _(some exceptions apply)_

## Using /damage

Thanks to the introduction of the [`/damage` command](https://minecraft.wiki/wiki/Commands/damage) (in 1.19.4 Java) we can use this command to inflict fake damage from one entity onto another with relative ease:

```mcfunction
# java
/damage <target> <amount> <damage_type> by <source entity>
```

so for example, to make a single wolf attack a player, you can run this command

```mcfunction
# java
/damage @e[limit=1,sort=nearest,type=wolf] 0 player_attack by @p
```
or to make all skeleton skeleton attack a zombie

```mcfunction
# java
/execute as @e[type=skeleton] run damage @s 0 player_attack by @e[limit=1,type=zombie]
```

In this example we're using `0` as the amount of damage, as we just want to pretend to deal damage to the entity, not actually deal any damage.

## Spawning a projectile with a specific owner

The way the game knows who got attacked by whom is by tracking the owner of a projectile through the projectiles `Owner` tag, which represents the owners UUID. We can use this to make a projectile that pretends to be from a specific entity by modifying this NBT tag.

For example you can use a snowball, as this projectile only deal damage to blazes. The snowball is summoned 2.3 blocks above the target so their hitboxes don't overlap (which would cause the snowball to ignore the target). 

| ⚠️ Important |
|--------------|
|If the player is crawling or it has a block above them, it won't work|

In the following example a skeleton tagged `attacker` is tricked into attacking a zombie tagged `target`.

```mcfunction
# summon the snowball
execute at @e[tag=attacker,type=skeleton] run summon snowball ~ ~2.3 ~ {Tags:["atk_target"]}
# make the snowball owner the zombie
execute as @e[tag=atk_target,type=snowball] run data modify entity @s Owner set from entity @e[limit=1,tag=target,type=zombie] UUID
```