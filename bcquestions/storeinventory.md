# Store a player's inventory and return it to them at some point


This is a rather difficult thing to do that requires some advanced techniques. And due to the matter of the problem, not all details can be covered in detail in this article and are left for the reader to implement and figure out.

Thus, in your case **it might be easier to just give every player a double chest and ask them to take off their items themselves**, if you can afford/expect this level of cooperation of players in your situation.

To get the items from the player, you need to kill them with the `keepinventory` gamerule switched off. Now the question is how you can store the items and give them back at a later point. (Turning on `immediateRespawn` and `showDeathMessages` off helps with making this more seamless for the player.)

For this, you need to put them somewhere in a confined space, so the items don't spill everywhere, and you also need to make sure only one player gets put into that area at a time, so the items don't get mixed up.

Same for the return part, as you only want to give the player who owns the items those items back. You also need to consider that a completely full inventory (including armor) will not be able to be picked up instantly by the player without them manually equipping their armor.

| ⚠️ Caution |
|------------|
|You will lose any item with the curse of vanishing enchantment|

### Custom Hopper Entity

This method requires you to make a custom entity that has both an `minecraft:inventory` and `minecraft:item_hopper` component.

The `inventory_size` needs to be at least 40 slots, but it is recommended in this case to just add a few more for good measure. 

```json
"components": {
  "minecraft:inventory": {
    "inventory_size": 45,
    "container_type": "container"
  }
}
```

Next, since you'll want to add an event that removes the `item_hopper` component and one that kills the entity (e.g. by setting its health to 0), both of these components need to be in a component group.  

```json
"component_groups": {
  "mcc:kill_entity": {
    "minecraft:health": {"value": 0, "max": 0}
  },
  "mcc:pickup_active": {
    "minecraft:item_hopper": {}
  }
}
```

*We can't just kill the entity without removing the item hopper functionality first, as it would spew out the items on death but would pick up 1-2 items during the death animation again which would then be deleted!*

For convenience, we can create a single event that deals with both of these component groups so we only need to execute one event.

```json
"events": {
  "mcc:release_items": {
    "add": {"component_groups": [ "mcc:kill_entity" ]},
    "remove": {"component_groups": [ "mcc:pickup_active" ]}
  }
}
```

For a better performance however, it is recommend removing the item_hopper component once you're done picking up the items through a dedicated event.

You are now ready to get the items out of the player, let them be picked up by your custom entity, link them through a [scoreboard ID system](/wiki/bcquestions/linkentity) (aka giving the entity and the player the same id score) and after the game is over, teleport the entity and the player into the same room and kill the entity (through the `/event` described above).

### `/structure`

One option that allows for an in game solution (commands only, so without the need to make an add-on) would be to save the item entities in a structure using the `/structure save` command, and giving them back using `/structure load`.

This has the **disadvantage** that structure names cannot be dynamic, so you have to hardcode all structure names that you intend to use at some point. This also means that you're very much limited in the amount of concurrently stored player inventories to the amount of structures you hardcoded.

Please note that while an add-on isn't necessarily required for this solution, using functions is still very much recommended.
