# Do something if a command block *wasn't* successful

## Comparator and redstone torch

We will need to use a comparator pointing into a block that has a wall redstone torch to invert the output. Keep in mind that redstone is not run every tick.

<p style="text-align: center;">
<img src="/wiki/assets/images/blockinvert.png" alt="Comparator and redstone torch setup" width="300px">
</p>

Furthermore, for `if` conditions we can use `unless` instead. For example

```mcfunction
execute unless entity @e[r=5] run say Nobody is within 5 blocks!
```

