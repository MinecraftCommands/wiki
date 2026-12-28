# Detect when the player hits an entity


## Durability armor

You can use `replaceitem` to equip an entity with a durability 1 item and then use the `hasitem` target selector to see if the mob does not have the armor equipped

```mcfunciton
replaceitem <entity> slot.armor.head with gold_helmet 1 1
```

Then to detect when the entity does not have the helmet

```mcfunction
execute as @e[hasitem={slot=slot.armor.head,quantity=0,item=gold_helmet}] run say empty head slot
```

## Mob anger

If your mob is neutral and when the player attacks it, other mob of the same type attacks the player, you can use this method. This works for wolves, piglins (when wearing gold), zombie piglins, among others.

<p style="text-align: center;">
<img src="/wiki/questions/hitdetection.png" alt="Setup with zombie piglins" width="300px">
</p>

In the image above, the :repeating_command_block: repeating command block kills items near the contraption, and the others:

```mcfunction
kill @n[type=zombified_piglin]
summon zombified_piglin <pos>
say hit
```

The :command_block: impulse command block is needs redstone, and all others are always active.

Keep in mind that the mob must be able to pathfind to the player, and `<pos>` should be replaced to the coordinates of the zombie piglin on the image above. This method isn't instant either, and can take some ticks to activate.

You might also want to kill chickens in the area, to avoid chicken jockeys.