# How to make hostile mobs friendly? / disable PvP?


## Disable both hostile and PvP
This method can be used to make, both, disable PvP and make hostile mobs passive.

### Weakness and resistance
If we give resistance level 5 or higher, the entity will be invulnerable to all damages except the `/kill` command. Weakness is recommended to avoid the player or mob to cause knockback.

| 📝 Note |
|---------|
|The entity will be invulnerable even to other damage sources, such as fall damage, entity cramming or attacks that aren't caused by the player.|

In this example, we are going to make all zombies unable to attack the player for one minute

```mcfunction
/effect give @e[type=zombie] weakness 60 127 true
```

And if we want the player to be unable to attack the zombie

```mcfunction
/effect give @a weakness 60 127
```

| 📝 Note |
|---------|
|You can still attack the player/entity if you have the sharpness enchantment, that's why we use resistance|

## Only disable hostile
This method won't work to disable PvP, it will only prevent the entity attacking the player.

### Follow range
You can use the invisibility effect to reduce this range, use mob heads, or you change a mobs' behavior file to change their follow range that way.

## Only disable PvP

You can use the gamerule `pvp` but you can not specify which players to take effect in, so it will take effect on everybody

```mcfunction
gamerule pvp false
```