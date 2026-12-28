# What is escaping?


## Introduction to Escaping
Escaping is the process of marking special characters in a :string: string to be interpreted literally rather than as part of a special syntax. Commands and :json: JSON rely on precise syntax, where unescaped characters can break the structure.

Escaping prevents errors and ensures that commands or :json: JSON structures function as intended. It is essential for handling characters like quotes (`"`) or backslashes (`\`) that are part of the syntax.

Using :json: JSON text components required escaping quotes with a backslash (`\`):

```mcfunction
/tellraw @a "I said \"Hi\" "
```

If the backslash (`\`) is removed, the quotes would be misinterpreted as the end of the string, causing a syntax error. Escaping ensures special characters like quotes or backslashes are treated as part of the message rather than command syntax.

## Combining Quotes to Avoid Escaping
When writing NBT, both types of quotes can be combined to avoid the need to escape (this is not valid for JSON): `'I said "Hi"'` = `I said "Hi"`

## Escaping backslashes
Note that this means a single backslash \ cannot be used on its own as it will attempt to escape the succeeding character, and therefore will need to be escaped itself

## Nested Strings
Escaping becomes more complex when dealing with nested strings, where one string contains another string. In such cases, you must escape both the inner and outer layers of quotes to ensure the entire structure is parsed correctly.

## Escaping in JSON Files
Escaping is also required in JSON files:

<details markdown="1">
  <summary>See example</summary>

```json
{
    "name": "",
    "text": [
        "{",
        "\"format_version\": \"1.12\",",
        "\"minecraft:recipe_furnace\": {",
        "\"description\": {",
        "\"identifier\": \"minecraft:furnace_beef\"",
        "},",
        "\"tags\": [\"furnace\", \"smoker\", \"campfire\", \"soul_campfire\"],",
        "\"input\": {",
        "\"item\": \"minecraft:beef\",",
        "\"data\": 0,",
        "\"count\": 4",
        "},",
        "\"output \": \"minecraft:cooked_beef\"",
        "}",
        "}"
    ]
}
```

</details>

The "text" list contains strings each one representing one line, because the text contains quotes, it must be scaped, inner quotes in `"format_version"` are escaped since they are inside a string, which is denoted by quotes.

## Common errors

Unescaped quotes:

```json
"text": "This is a "broken" string"
```

The quotes must be escaped.

```json
"text": "This is a \"broken\" string"
```

Mismatched Quotes:

```mcfunction
/tellraw @a "Hi\"
```

This quote must not be escaped, as it defines the end of the string. The backslash must be removed to be interpreted correctly.