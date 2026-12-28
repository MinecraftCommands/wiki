# Select players with exactly X amount of items?

In the **1.18.20 beta** they added the [`hasitem`](https://minecraft.wiki/wiki/Target_selectors#Selecting_targets_by_item) target selector, which allows you to check for specific amounts (as [ranges](/wiki/bcquestions/range)) of items in entities inventories. Below is an example (using 1.19.50 execute), check the link above for more information.

```mcfunction
execute as @a[hasitem={item=apple,quantity=5..}] run say I have 5 or more apples in my inventory
```