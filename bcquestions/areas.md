# Do something if a player is in certain areas


## Singe area
### Sphere selection
This method selects players in a radius, `x y z` define the center, and `distance` the radius.In Java: `@a[x=0,y=90,z=0,r=6]` selects players up to 6 blocks away. It uses `r` (max) and `rm` (min). It uses the entity position (center of feet).

### Cubic selection
This method selects players in a box. `x y z` define the origin, `dx dy dz` define the size of the bounding box, keep in mind that `dx dy dz` add `1` on each axis (e.g. `x=37,dx=10` is `37` to `48`). Keep in mind that this checks any part of the hitbox not only entity position, so heads can count

## Multiple areas

This mostly comes up as a question to change the gamemode in a certain area (e.g., spawn, safe zones, etc.), so we will focus on that, but this can be applied to any use case. For questions to do something once a player enters a single area, [look here](/wiki/bcquestions/runonce).

The naive approach would be to put everyone in a radius X around the worldspawn (e.g. at 0 0 0) to adventure mode and everyone outside of it to survival mode.

```mcfunction
gamemode adventure @a[x=0,y=0,z=0,r=X]
gamemode survival @a[x=0,y=0,z=0,rm=X]
```

This method quickly falls apart if you have a non-spherical or non-box shaped area or you want this to apply to more than one area, because a player will always be outside of the other areas, even if they are inside one, so will always end up in survival.

### Hardcoded locations

The best way to make sure players are in one of multiple areas without overwriting each other, is to use a tag: So instead of applying the desired effect to each area individually, you tag all players that are in one of the areas and apply the effect once to all of them (or everyone else). But this method requires a separate command block for each location. For a large number of locations, use the anchor entity method.

```mcfunction
# Command blocks / tick function
tag @a remove inArea
tag @a[x=0,y=0,z=0,r=X] add inArea
tag @a[x=100,y=64,z=100,dx=70,dy=16,dz=28] add inArea
....
gamemode adventure @a[tag=inArea]
gamemode survival @a[tag=!inArea]
```

To prevent chat spam for the players and unnecessary gamemode changes, we suggest using the gamemode selector argument on the last two commands:

```mcfunction
gamemode adventure @a[tag=inArea,m=!adventure]
gamemode survival @a[tag=!inArea,m=!survival]
```

### Anchor entities

If you need to check if the player is in one of several spherical areas, for example to switch gamemode to adventure, then you can use some kind of entity as an anchor to check if the player is nearby.

```mcfunction
# Summon marker
summon armor_stand <pos>
tag @n[type=armor_stand] add adventure_area

# Command blocks / tick function
execute as @a[gamemode=survival] at @s if entity @n[type=armor_stand,tag=adventure_area,r=X] run gamemode adventure
execute as @a[gamemode=adventure] at @s unless entity @n[type=armor_stand,tag=adventure_area,r=X] run gamemode survival
```

`X - distance at which players should be switched into adventure mode.`
    
### Block layer

If you need to execute a command when a player enters a very randomly shaped area, then you can place under the map, for example, at a height of Y=-63, a layer of some block that you will check under the player.

For example, you want to create an area on your map where the player will be detected if the player is not sneaking. This example will check the red_concrete block at Y=-63 for this area:

```mcfunction
# Command block / tick function (1.20.5+)
execute as @a at @s if block ~ -63 ~ red_concrete run say You have been found!
```

<p style="text-align: center;">
<img src="/wiki/assets/images/areas.png" alt="Block layer mode" width="300px">
</p>
