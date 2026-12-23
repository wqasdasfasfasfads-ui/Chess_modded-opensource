# ModChess

Browser chess with mods, bots, a story mode and online rooms.

## Run

Install [Node.js](https://nodejs.org), then:

```
npm install
npm start
```

Open http://localhost:3000. On Windows you can run `start.bat`.

## Layout

- `server.js`: HTTP server and online rooms
- `views/`: EJS pages
- `public/`: scripts, styles, images
- `mods/`: built-in `.modchess` mods (JSON)

Castling and en passant are not implemented.

## License

Code: MIT (see `LICENSE`).

Chess pieces in `public/pieces/`: "cburnett" set by Colin M.L. Burnett, CC BY-SA 3.0, via the lichess repository. The MIT license does not cover them.

Images in `public/story/` are not covered by the MIT license.
