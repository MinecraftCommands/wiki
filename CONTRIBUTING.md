# Contributing


## Codeblocks and Details

In order to get `mcfunction` syntax highlighting in an article, use code blocks with the mcfunction language defined like this

````mcfunction
```mcfunction
# Comment
say this is a command
```
````

When typing code longer than several lines, and to prevent cluttering the article with commands/:json: JSON, wrap your code into an HTML `details` tag, which will result in previewing it like this:

<details markdown="1">
  <summary>See commands</summary>

```mcfunction
# Command blocks
say this is a command
```
</details>

This is accomplished by typing the following code

````html
<details markdown="1">
  <summary>See commands</summary>

```mcfunction
# Command blocks
say this is a command
```
</details>
````
## Editing syntax highlighting

The rules of syntax highlighting are defined in `assets\js\head-custom.js` (line 1) and color definitions can be found in `assets\css\head-custom.css` (line 1). For example, to add highlighting for a backslash:

```js
Prism.languages.mcfunction = {
  // Existing code here
  'backslash': {pattern: /\\/, greedy: true},
};
```
```css
  /* existing code here */
  .token.backslash { color: #ffee11; }
```

## Emoji

Emojis are supported in the wiki as :`emoji_name`:, and these are the ones available:

| Code (what you write)            | Emoji (what will be shown) |
| -------------------------------- | -------------------------  |
| :`any`:                          | :any:                      |
| :`boolean`:                      | :boolean:                  |
| :`byte`:                         | :byte:                     |
| :`byte_array`:                   | :byte_array:               |
| :`double`:                       | :double:                   |
| :`float`:                        | :float:                    |
| :`int`:                          | :int:                      |
| :`int_array`:                    | :int_array:                |
| :`list`:                         | :list:                     |
| :`long`:                         | :long:                     |
| :`long_array`:                   | :long_array:               |
| :`short`:                        | :short:                    |
| :`string`:                       | :string:                   |
| :`struct`:                       | :struct:                   |
| :`armor_stand`:                  | :armor_stand:              |
| :`area_effect_cloud`: or :`aoe`: | :area_effect_cloud:        |
| :`fireball`:                     | :fireball:                 |
| :`command_block`:                | :command_block:            |
| :`chain_command_block`:          | :chain_command_block:      |
| :`repeating_command_block`:      | :repeating_command_block:  |
| :`command_blocks`:               | :command_blocks:           |
| :`folder`:                       | :folder:                   |
| :`file`:                         | :file:                     |
| :`steve`: or :`player`:          | :steve:                    |
| :`minecraftcommands`:            | :minecraftcommands:        |
| :`json`:                         | :json:                     |

### Adding new emojis

To add new emojis, go to the `assets\js\head-custom.js` file and add a new entry to the `emojis` object in line 125.

```js
var emojis = {
  // existing code here
  "new_name": "https://example.com/image.png"
};
```

## Article names

Keep the article names all lowercase without any separator between words, like how it's done in all existing articles.

## Redirects

You might want to add redirects to your page, like how typing `minecraftcommands.github.io/wiki/questions/item` automatically redirects to `minecraftcommands.github.io/wiki/questions/detectitem`. For that, edit the object found at line 27 in the `404.html` file.

```js
const redirects = {
  // existing code here
  "newpage" : ["commonredirect","alias","otherredirect"]
}
```

You can use this for other aliases of your page, common typos or that changing the order of the words in the article name leads to the same page.

## Search functionality and sidebar navigation

Add your article into the corresponding category in the `articles` constant in `_includes/head-custom.html` (line 200) to make it appear in the sidebar. Here you can also add keyboards so it can be searched with other words instead of just the article title, for example:

```js
{ text: "How to make a datapack", id: "makedatapack", keyboards: "folder structure files advancements functions" }
```

## Smaller images

To adjust image size and align center, use HTML directly in the `.md` file

```html
<p style="text-align: center;">
<img src="/wiki/assets/images/example.png" alt="Descriptive text" width="300px">
</p>
```

## Missing information

If you know information about these changes, please update their respective articles

* `bcquestions/raycast`: Please note that there seems to be a limitation at the time of writing (1.18) that limits the entities up/down movement to 45° angles or just straight up
* `bcquestions/lookat`: Due to how rotations work in bedrock, this tends to be somewhat inaccurate when the target is on a different y level than the player. Hopefully this will be resolved when the new execute arrives in 1.19.
* `questions/shootfacing`: You may notice that in the case of the datapack, the schedule is runs with a delay of 2 ticks, but not 1 tick. This is because inside a tick schedule, the tick function runs before the schedule function runs, and therefore a 1 tick delay when running from a tick function will run the function on the same tick, but not on the next one.