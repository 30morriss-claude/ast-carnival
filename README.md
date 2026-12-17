# AST Carnival: The Golden Premiere

The carnival website. All the words on it live in one file: **`content.js`**.

## Change something on the website

1. Click **`content.js`** in the list of files above.
2. Click the **pencil** at the top right of the file.
3. Change only the words between the `"quote marks"`. Keep every quote mark, comma and bracket.
4. Click the green **Commit changes** button, then **Commit changes** again.
5. Wait 1 to 2 minutes and refresh the website.

Anything left empty, like `""`, shows as "Coming soon" by itself.

## Example: fill in a booth

In `content.js`, find the **BOOTHS PAGE** part. Every booth is one movie ticket. Find the ticket you want and type between the quotes. For example, Grade 3 could become:

```js
          {
            ticket: "Grade 3",
            name: "The Popcorn Stand",
            movie: "The Greatest Showman",
            about: "Caramel and cheese popcorn, popped while you wait",
            picture: "tent"
          },
```

`picture` is the little drawing on the ticket. All the words you can use are listed right above the booths in `content.js`.

To empty a booth, clear the words between the quotes again. It then says "Coming soon". To add a booth, copy one whole ticket, from `{` to `},`, and paste it below another one.

## Example: change a Spirit Week photo

1. Open the **`images`** folder and choose **Add file**, then **Upload files**.
2. Drop the photo in and click **Commit changes**. Use a simple file name with no spaces, like `pajamas.jpg`.
3. In `content.js`, find the day and type the photo's name: `photo: "images/pajamas.jpg"`
4. Change `photoDescription` too. It's read aloud to people who can't see the photo.

Photos under 1 MB load fastest on phones. Only use photos you're allowed to use.

## When everything is final

- The red "Details may change" label: in **EVENT DETAILS**, empty it: `note: ""`
- The "Draft" label on the schedule: in **SCHEDULE PAGE**, empty it too: `label: ""`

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

Photos: [Pexels](https://www.pexels.com/), except Taylor Swift on Doppelgänger Day: photo by [Paolo Villanueva](https://commons.wikimedia.org/wiki/File:Taylor_Swift_The_Eras_Tour_The_Folklore_Set_Era_%2853109497801%29.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped. That license asks for the credit at the bottom of the page, so keep it as long as the photo is on the website.

Fonts: Anton and Archivo, both under the [SIL Open Font License](https://openfontlicense.org/).
