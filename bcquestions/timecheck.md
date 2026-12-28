# Detect when it's daytime/nighttime

If you want the command to run once it changes from day to night or vice versa, :command_block: impulse unconditional needs redstone command block, if you want the command to run every tick it's day or night, use :repeating_command_block: repeating unconditional needs redstone command blocks.

## Creaking hearts

The recommended method uses creaking hearts, since a comparator can read them and they only produce a signal if it's nighttime

<p style="text-align: center;">
<img src="/wiki/assets/images/timecheck-creaking.png" alt="Creaking heart setup" width="300px">
</p>

In the setup above, the bottommost command block activates during the night, and the topmost command block activates during the day

## Villager

Since villagers sleep at night, we can have one right next to a bed and pressure plate, like this:

<p style="text-align: center;">
<img src="/wiki/assets/images/timecheck-villager.png" alt="Villager setup" width="300px">
</p>

Note: there are 2 string among the tripwires.

## Daylight detector

This method requires the daylight detector to be exposed to sky, and not rain (you can build it in a desert or other biomes without precipitation)

<p style="text-align: center;">
<img src="/wiki/assets/images/timecheck-daylightdetector.png" alt="One daylight detector on top of a command block and one inverted daylight detector on top of another command block" width="300px">
</p>