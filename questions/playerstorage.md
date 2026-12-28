# Create per player storages?


Scores are great to store values for each player, but it has the inconvenience that only integer values can be used. All entities have a `data` field where we can store any value we want, but sadly this isn't available with players since player data can't be modified. Storages, in the other hand, can store any type of data like :string: strings, :double: doubles or :list: lists, but can't be directly associated to the player. But we have some ways to store arbitrary data per player

This tutorial assumes you already have set up a [scoreboard ID system](/wiki/questions/linkentity) with the score of `ID`.

## Assigned marker entity

We can link a marker entity with the player and store any data we want in the marker `data` field, running this commands `as` the player and `at` the position to store the entity (must be a `forceloaded` chunk)

```mcfunction
summon marker ~ ~ ~ {Tags:["new_storage","storage"]}
scoreboard players operation @n[tag=new_storage,type=marker] ID = @s ID
tag @n[tag=new_storage,type=marker] remove new_storage
```

Then we [find the entity with the same score](/wiki/questions/findsamescoreentity) and store the values there, for example, we want to store the current X position into a list to retrieve it later:

```mcfunction
tag @s add this_player
execute as @e[tag=storage,type=marker] if score @s ID = @p[tag=this_player] ID run data modify entity @s data.list_of_x_positions append from entity @s Pos[0]
tag @s remove this_player
```

The same method can be used to find the entity with the same score and use the `data` field for any other purpose.

```mcfunction
tag @s add this_player
execute as @e[tag=storage,type=marker] if score @s ID = @p[tag=this_player] ID run data get entity @s data.list_of_x_positions
tag @s remove this_player
```

## Storage

Storages are global, but we can use a list with one object per player that has the player ID to reference it, for example

```json
# storage example:database
{
    players: [
        {
            ID: 1,
            other_data:"test string"
        },
        {
            ID: 2,
            custom_list: ["list","of","entries"]
        }
    ]
}
```

In this tutorial the `example:database` storage will be where the data is stored and the `example:data this` storage serves as a temporary storage.

### Store data

To store the data, we will first empty the temporary storage, then store the player ID there alongside any wanted data, and then we will run a macro function to modify the storage, function `example:store_database` should be executed as the player.

```mcfunction
# function example:store_database
## Temp storage cleanup
data remove storage example:data this
## Put data to save into temp storage
data modify storage example:data this set value {example_data:"test string"}
## Get ID
execute store result storage example:data this.ID int 1 run scoreboard players get @s ID
## Run function to store it in the database
function example:macro/store_database with storage example:data

# function example:macro/store_database
## Create player index if it does not exist
$execute unless data storage example:database players[{ID:$(ID)}] run data modify storage example:database players append value {ID:$(ID)}
## Store data from temp storage
$data modify storage example:database players[{ID:$(ID)}] merge from storage example:data this
```

### Retrieve data

To retrieve the data, we get the player ID into the temporary storage and then run a macro function to query from the player storage.

```mcfunction
# function example:retrieve_data
execute store result storage example:data this.ID int 1 run scoreboard players get @s ID
function example:macro/retrieve_data with storage example:data

# function example:macro/retrieve_data
$data modify storage example:data this set from storage example:database players[{ID:$(ID)}]
```

Now we can access the data of this unique player stored in the temporary storage `example:data this`

```mcfunction
data get storage example:data this
```
