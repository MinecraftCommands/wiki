# Raycast


| 📝 Note |
|--------------|
|If you're trying to check whether an entity / player is looking at a specific entity / position, you might be able to use a more streamlined method [described here](/wiki/questions/lookat)|

## What is a raycast?

Raycasting (or more accurately in this context: ray marching) in minecraft commands describes a process of moving forward in small increments (basically "drawing" a line) until a certain condition is met. It has many possible use cases, most often it is used to check what a player/entity is looking at by following the looking direction.

A raycast is possible due to the introduction of [local coordinates](https://minecraft.wiki/wiki/Coordinates#Local_coordinates) (`^ ^ ^`) which allows a command's origin to be moved relative to the entities local coordinates instead of absolute or world based relative coordinates.

In all of the below examples, we'll use a step-size of 0.1 blocks at a time. This is a reasonable compromise between error margin and performance hit, but depending on the use case, a smaller or larger step size is absolutely thinkable.

Due to the way these raycasts tend to be implemented, they move forward until they hit the desired target (e.g., a block that is not air, but you may also want to not detect other non-solid blocks as water). However, this way it is possible that a ray will never find its terminating condition, so a second ending condition is added: The maximum step amount. This generally consists of a scoreboard value that is increased/decreased with every step, counting the number of steps, thus, stopping the ray after a certain distance.

Please remember that a raycast _can_ (depending on the exact implementation) be a somewhat performance intensive procedure, so you need to try to find a balance between accuracy, distance and frequency of your raycast to avoid lag.

You can generate a raycasting datapack using this generator: [https://sourceblock.net/beta/en-US/tools/data-packs/raycasting-generator](https://sourceblock.net/beta/en-US/tools/data-packs/raycasting-generator)

Example visualization of a raycast:

<p style="text-align: center;">
<img src="/wiki/assets/images/raycast.gif" alt="Raycasting GIF" width="300px">
</p>

## Without an entity

This is the preferred method of raycasting, as this entityless approach causes less strain on the server, and you don't need to clean up the used entity afterwards. Of course, you can still summon an entity to mark the position you've found for later usage, but it is often encouraged to do it all in a single tick.

This method only works in a single tick, so if you need the raycast to be over a period of time instead of instantaneous, use the entity based method instead. It also requires functions to work, so if you're unable to use a datapack, you also need to use the other method.

First, the command that will initiate a raycast. We're anchoring the execution point at the entities eyes (moving up from their feet), changing the execution position to the eye level, and then, due to a quirk in minecraft's keeping of context, move the anchor back to the feet to avoid the game reapplying the height of the eyes to every step. The subcommand `anchored feet` should not be used in recent versions of the game.

```mcfunction
execute as <shooter> at @s anchored eyes positioned ^ ^ ^ anchored feet run function namespace:start_ray
```

Next up, the ray setup. We need to set a maximum amount of steps that we can go before we abort our search. This means we can just set a score to the maximum amount of steps. Here, a `dummy` scoreboard named `ray_steps` is used. It's set to 50 steps, so a maximum distance of 5 blocks considering our step distance is 0.1 blocks per step (which is also the reach distance of a player). We also want to store whether our ray successfully hit something, so we know whether to continue or to stop. In this case, another `dummy` objective is used, called `ray_success`. Instead of two scoreboards, you can also use a single scoreboard and use [fake players](/wiki/questions/fakeplayer) to store the scores.

```mcfunction
# function example:start_ray
scoreboard players set @s ray_steps 50
scoreboard players set @s ray_success 0
function example:ray
```

Next, the actual ray is being cast. For that, we first check whether our stopping condition has been achieved and run a success function if we did. Next, we count up the steps we can still take by 1. And lastly, we run the function again, moved forward by our step size, if we neither hit the stopping condition nor the maximum step size. In this example, the stopping condition is hitting a block that is not air.

```mcfunction
# function example:ray
execute unless block ~ ~ ~ air run function example:hit_block
scoreboard players remove @s ray_steps 1
execute if score @s ray_steps matches 1.. if score @s ray_success matches 0 positioned ^ ^ ^0.1 run function example:ray
```

Lastly, we can use the success function to run whatever we intend to do at the found place. In this case, we'll just set a stone block. _Make sure to set the `ray_success` score to 1 at some point in the function, though!_

```mcfunction
# function example:hit_block
scoreboard players set @s ray_success 1
setblock ~ ~ ~ stone
```

And that's the basic skeleton of a raycast, which can now be extended to your heart's content.

<details markdown="1">
  <summary>See datapack</summary>

```mcfunction
# function example:start_ray
scoreboard players set @s ray_steps 50
scoreboard players set @s ray_success 0
function example:ray

# function example:ray
execute unless block ~ ~ ~ air run function example:hit_block
scoreboard players remove @s ray_steps 1
execute if score @s ray_steps matches 1.. if score @s ray_success matches 0 positioned ^ ^ ^0.1 run function example:ray

# function example:hit_block
scoreboard players set @s ray_success 1
setblock ~ ~ ~ stone
```
</details>

Since 1.20.2, we can use `return` to stop a function early. So the `example:ray` function does not need to check the value of the `ray_success` since we don't need this scoreboard anymore.

```mcfunction
# function example:ray
execute unless block ~ ~ ~ air run return run function example:hit_block
scoreboard players remove @s ray_steps 1
execute if score @s ray_steps matches 1.. positioned ^ ^ ^0.1 run function example:ray
```

<details markdown="1">
  <summary>See datapack</summary>

```mcfunction
# function example:start_ray
scoreboard players set @s ray_steps 50
function example:ray

# function example:ray
execute unless block ~ ~ ~ air run return run function example:hit_block
scoreboard players remove @s ray_steps 1
execute if score @s ray_steps matches 1.. positioned ^ ^ ^0.1 run function example:ray

# function example:hit_block
setblock ~ ~ ~ stone
```
</details>


## With an entity

Please see the [without an entity](#without-an-entity) section above for a step by step explanation, as in this section only the differences will be highlighted.

The main difference being that we are now moving an entity instead of just the execution context, so we also need to create said entity.

```mcfunction
# function example:start_ray

# summon entity to use as a marker
summon marker ~ ~ ~ {Tags:["ray_marker"]}
# make sure the marker entity is rotated in the same way as the executing entity
rotate @e[tag=ray_marker,type=marker] ~ ~

scoreboard players set @e[tag=ray_marker,type=marker] ray_steps 50
scoreboard players set @e[tag=ray_marker,type=marker] ray_success 0
execute as @e[tag=ray_marker,type=marker] at @s run function example:ray

kill @e[tag=ray_marker,type=marker]
```

You can alternatively use `/execute summon` to avoid reselecting the entity after summoning it (which could fail or select the wrong entity).
<details markdown="1">
  <summary>See datapack</summary>

  ```mcfunction
# function example:start_ray
execute summon marker run function example:ray_setup

# function example:ray_setup
scoreboard players set @s ray_steps 50
rotate @s ~ ~
function example:ray
kill @s

# function example:ray
execute unless block ~ ~ ~ air run return run function example:hit_block
scoreboard players remove @s ray_steps 1
tp @s ^ ^ ^0.1
execute if score @s ray_steps matches 1.. at @s run function example:ray

# function example:hit_block
setblock ~ ~ ~ stone
```
</details>

For versions before 1.17, `are_effect_cloud` entity should be used and for versions before 1.21.2 the `rotate` command should be changed to `tp @e[tag=ray_marker] ~ ~ ~ ~ ~`

We are now executing the ray function as the marker entity instead of the executing entity. So, to move the execution position, we need to teleport the entity and make sure we re-align the function position to the entity at every step, instead of just repositioning the execution context.

```mcfunction
# function example:ray
execute unless block ~ ~ ~ air run function example:hit_block
scoreboard players remove @s ray_steps 1
tp @s ^ ^ ^0.1
execute if score @s ray_steps matches 1.. if score @s ray_success matches 0 at @s run function example:ray
```

Make sure you kill the entity once it's done its job, for example, by putting the kill command into the success function or at the end of the `start_ray` function.

If you're doing this **without a datapack**, just using commands, then you just need to make sure all the commands that are in the `ray` function are executed as and at the ray_marker entity, that the commands in the `start_ray` function are executed as the ray shooter entity and that you're only affecting the one ray_marker that was summoned on that entity.


| ⚠️ Important |
|--------------|
|Killing any entity, **including marker entities**, will create a _vibration_ game event, which will trigger things such as sculks sensors. If you must raycast with an entity, you may want to teleport the marker into the void before killing it.|
