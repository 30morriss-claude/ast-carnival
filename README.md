# AST Carnival: The Golden Premiere

The carnival website. All the words on it live in one file: **`content.js`**.

## Change something on the website

1. Click **`content.js`** in the list of files above.
2. Click the **pencil** at the top right of the file.
3. Change only the words between the `"quote marks"`. Keep every quote mark, comma and bracket.
4. Click the green **Commit changes** button, then **Commit changes** again.
5. Wait 1 to 2 minutes and refresh the website.

Anything left empty, like `""`, shows as "Coming soon" by itself.

## Example: add a booth

In `content.js`, find the **BOOTHS PAGE** part. Fill in the first empty card:

```js
      {
        name: "Reel Popcorn Co.",
        sells: "Popcorn",
        about: "Fresh caramel and cheese popcorn, popped while you wait.",
        photo: ""
      },
```

To remove a booth, empty the quotes again. Need more than 8? Copy one whole card, from `{` to `},`, and paste it below another one.

## Example: add a photo

1. Open the **`images`** folder and choose **Add file**, then **Upload files**.
2. Drop the photo in and click **Commit changes**. Use a simple file name with no spaces, like `popcorn.jpg`.
3. In `content.js`, type its name: `photo: "images/popcorn.jpg"`

Photos under 1 MB load fastest on phones.

## If the website says "Back in a moment"

There's a small typo in `content.js`. The page tells you which line it's near. It's almost always a missing quote mark or comma.

To go back to the last version that worked:

1. Open `content.js` and click **History**.
2. Click the version before yours, then the **...** menu and **View file**.
3. Copy everything, paste it over the broken version using the pencil, and commit.

## If the event name or date changes

Change it in `content.js` as usual. The little preview card that appears when you paste the link in a chat is separate: its words are in the `.html` files and its picture is `assets/share.jpg`.

## Please leave these alone

The `assets` folder and the `.html` files are the design.

Photos: [Pexels](https://www.pexels.com/). Fonts: Anton and Archivo, both under the [SIL Open Font License](https://openfontlicense.org/).
