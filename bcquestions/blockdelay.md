# Add a delay to a command block


## Scoreboard

You can just give a commandblock a delay directly through its interface, unless you want to make a timer for every player, then we will need a scoreboard.

For a scoreboard timer you can have a repeating commandblock somewhere that's counting up/down in a particular scoreboard objective and then use `execute if score` in the commandblock that should have the delay. You can either use individual player scores (recommended for player dependent events/delays) or "[fake player](/wiki/bcquestions/fakeplayer)" scores (set "fake" values for player names, recommended for player independent delays).

```mcfunction
# Setup
scoreboard objectives add timer dummy

# The repeating command_block
scoreboard players add @a timer 1

# The command_block that should run for every player with a timer score of 100
execute as @a[scores={timer=100}] run say This command has 5 seconds delay.
scoreboard players reset @a[scores={timer=100..}] timer

# Alternatively for a fake player timer
scoreboard players add $FakePlayer timer 1
execute if score $FakePlayer timer matches 120 run say This command has 6 seconds delay.
execute if score $FakePlayer timer matches 120.. run scoreboard players reset $FakePlayer timer
```

You can also make the delay more dynamic by setting a score of a fake player and comparing it to the players score:

```mcfunction
# Set delay
scoreboard players set #delay timer 300

# Command block / tick function
execute as @a if score @s timer >= #delay timer store success score @s timer run say Custom delay command.
```