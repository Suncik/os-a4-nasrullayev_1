# X va O — C + WebAssembly

Brauzerda ishlaydigan "X va O" o‘yini. O‘yin mantiqi va kompyuter raqibi C tilida yozilgan va Emscripten yordamida WebAssembly’ga kompilyatsiya qilinadi. Interfeys HTML, CSS va JavaScript’da.

## Imkoniyatlar

- Kompyuter minimax algoritmi asosida yuradi (C tilida)
- Uchta qiyinlik darajasi: Oson, O‘rtacha, Yengilmas
- G‘alaba, mag‘lubiyat va duranglar hisobi

## Fayllar

| Fayl | Vazifasi |
|------|----------|
| `game.c` | O‘yin mantiqi va minimax algoritmi |
| `index.html` | Sahifa tuzilishi |
| `style.css` | Dizayn |
| `script.js` | C funksiyalarini chaqirish va interfeys |
| `Makefile` | Kompilyatsiya buyruqlari |

## Talablar

- Emscripten SDK     
- Python 3

## Ishga tushirish

### Linux / WSL

```bash
make
make run
```

### Windows (PowerShell)

```powershell
emcc game.c -O2 -sEXPORTED_RUNTIME_METHODS=cwrap -o game.js
python -m http.server 8000 --bind 127.0.0.1
```

Brauzerda oching: http://127.0.0.1:8000

## Muallif

- **F.I.Sh:** Nasrullayev Sunnatillo
- **Guruh:** SRM002-2
- **Mavzu:** X va O o‘yini (C + WebAssembly)