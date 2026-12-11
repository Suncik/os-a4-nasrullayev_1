all:
	emcc game.c -O2 -sEXPORTED_RUNTIME_METHODS=cwrap -o game.js

run:
	python3 -m http.server 8000

clean:
	rm -f game.js game.wasm