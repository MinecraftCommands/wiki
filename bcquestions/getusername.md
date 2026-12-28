# Get the player username


## Text components

This method only works if you want to display a playername in chat, title, subtitle, actionbar, in a sign or other places where text components are valid (and can be [resolved](https://minecraft.wiki/w/Text_component_format#Component_resolution)). For example, showing the name of the nearest player in the chat. Keep in mind that if no entity matches the selector it will default to an empty string. If multiple entities match the selector it will be displayed as "Player1, Player2, Player3".

```mcfunction
tellraw @a {"rawtext":[{"selector":"@p"}]}
```