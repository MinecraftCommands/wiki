# Make compass point towards player/location


## Worldspawn

Since the compass will always point to the world spawnpoint, your only option is to move the worldspawn to the player you want to point the compass towards. **This means it can only point to one player at a time and the pointing is global, meaning everyone sees the same compass pointing.**


```mcfunction
execute at @p[<your target player>] run setworldspawn ~ ~ ~
```

| 📝 Note |
|---------|
|If a player dies, they will respawn at the world spawn (unless they have an individual spawn set), which this method is moving around|
|To avoid this issue, you need to detect when the players respawn to then teleport them to the intended respawn point. You will need [to detect death](https://wiki.bedrock.dev/commands/on-player-death)|