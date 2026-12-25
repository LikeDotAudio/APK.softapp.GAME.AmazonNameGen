# Amazon Store Name Generator — player manual

← [Repo README](../../README.md)

## Purpose

The page spins invented brand names, all in capital letters. It is a toy.

## Before you start

- Open the game from the OS **Games** menu, or open `index.html` in a browser.

## The screen

![The slot machine with a generated name on the reels](../%F0%9F%93%B8Shots/name-generator.png)

Fifteen reels show the name. The name also shows below the machine. Three buttons select the length. A table keeps the history of this session.

## Spin a name

1. Press **Short**, **Medium** or **Long**.
2. Wait for the reels to stop.
3. Read the name below the machine.
4. Look in the **Generated Brand Names** table for the earlier names.

Short names have 3 to 5 characters. Medium names have 6 to 9. Long names have 10 to 15 and can have one hyphen.

Press F1 or the `?` button for help.

## Troubleshooting

| Problem | Cause | Action |
|---|---|---|
| The buttons do not work | The reels still spin | Wait until they stop. |
| The history is empty after a reload | The page saves nothing | Copy the names that you want to keep. |
| A card with `sdk_missing` or `script_error` | A vendored script did not load | Reload the page from a complete copy of the repo. |

## Limits

- The page does not check if a name is already a trademark.
- The history lasts only while the page is open.
