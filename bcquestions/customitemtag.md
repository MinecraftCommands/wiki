# Give an item a custom tag to identify it by


## Item data
To get an item with specific data, you can use a number between `2,147,483,647` and `-2,147,483,648`.

```mcfunction
give <target> <item> <amount> <data>
```
So for example:

```mcfunction
give @s stick 1 5
```

This stick will have a data of 5, that we can detect with the `hasitem` argument like this:

```mcfunction
/effect @a[hasitem={item=stick,data=5}] speed
```

## Name with color codes
We can use color codes to change the name of an item of an apple to, for example, `§r§fApple`, which is indistinguishable from a normal apple name, but you can detect if it's dropped with this command:

```mcfunction
kill @e[type=item,name="§r§fApple"]
```
