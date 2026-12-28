# openkapell.com

[한국어](README.ko.md)

The front page of [OpenKapell](https://github.com/openkapell/openkapell), an app that shows you which instrument you are hearing.

| Page | Address |
|---|---|
| Home | https://openkapell.com/ |
| Home in Korean | https://openkapell.com/ko/ |
| Credits and terms | https://openkapell.com/credits/ |

There is no server and no outside library. The files in the `site` folder are all it needs. The birthday pages at `openkapell.com/birthday/` are in [a repository of their own](https://github.com/openkapell/birthday).

## Open it on your computer

Double-clicking the file does not work. Run this in the `site` folder, then open `http://localhost:8000/`. The birthday buttons lead nowhere there.

    python3 -m http.server 8000 --bind 127.0.0.1

## Privacy

- The site uses no cookies and stores nothing on your device.
- A name typed for the birthday song goes after the `#` in the address, which is never sent to a server.
- YouTube is contacted only when you press a video.
- Visits are counted with Cloudflare Web Analytics, which Cloudflare adds when it serves the page from `openkapell.com`.

## License

The code is MIT (`LICENSE`). The writing is CC BY 4.0. Instrument sounds, scores and pictures follow the terms listed one by one on [the credits page](https://openkapell.com/credits/).

— **Jiwoong · OpenKapell**
