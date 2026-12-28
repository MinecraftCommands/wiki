# Do conditions with functions


### My condition is whether or not a selector matches anything

For example, you want to execute a command when `@a[tag=TeamChange]` finds something.

The easiest way to do this is by prefixing the command with an `execute if entity`:

```mcfunction
execute if entity @p[tag=TeamChange,limit=1] run say test

# another example
execute if entity @p[tag=TeamChange,limit=1] run function code:team_change
execute unless entity @p[tag=!Ready,limit=1] run function code:ready
```

Notice the `@p` in the above command, this is purely for performance reasons so the game stops after the first matching entity it found. [If you want to check whether there are an exact amount of entities found with a selector, click here](/wiki/bcquestions/numplayers).