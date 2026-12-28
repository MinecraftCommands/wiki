# Detect when it's daytime/nighttime


## Predicate

You can use `time_check` predicate to detect the current time, for example, to detect daytime:

```json
{
  "type": "minecraft:time_check",
  "clock": "minecraft:overworld",
  "value": {
    "min": 0,
    "max": 12000
  },
  "period": 24000
}
```

So:

```mcfunction
execute if predicate example:daytime run say day time
# Or
execute if predicate {"type":"minecraft:time_check","clock":"minecraft:overworld","value":{"min":0,"max":12000},"period":24000} run say daytime
```

## Scores

You can store the current daytime output of `time get` into a scoreboard and then check the value of the scoreboard, for example

```mcfunction
execute store result score #daytime <score> run time query daytime
```

To check the value, [ranges](/wiki/questions/range) are used:

```mcfunction
execute if score #daytime <score> matches 0..12000 run say day
execute if score #daytime <score> matches 12000..23999 run say night
```
