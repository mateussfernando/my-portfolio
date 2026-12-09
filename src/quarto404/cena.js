// dados da cena 3D da abertura, gerados junto com o modelo no Blender
const R = '/quarto404/'

const texturas = ["cidade1.webp", "cidade2.webp", "cidade3.webp", "floor.png", "ceil.png", "wall.png", "wood.png", "carpet.png", "metal.png", "rug.png", "quilt.png", "white.png", "black.png", "nbkeys.png", "mat.png", "rgbfront.png", "rgbbase.png", "rgbkeys.png", "mouse.png", "fabric.png", "mug.png", "coffee.png", "books.png", "regua.png", "board.png", "led.png", "tower.png", "plastic.png", "rack.png", "crt.png", "poster1.png", "poster3.png", "poster2.png", "door.png"]

const cena = {
  bin: R + 'quarto.bin',
  lm1: R + 'luz/neon.webp',
  lm2: ['monitor', 'corredor', 'sombras'].map((n) => `${R}luz/${n}.webp`),
  tex: Object.fromEntries(texturas.map((f) => [f.split('.')[0], R + 'texturas/' + f])),
  S: {"win": 3.0, "mon": 0.8, "hall": 2.0},
  meta: {"n": 14614, "groups": [{"mat": "floor", "runs": [[1, 1, 1]]}, {"mat": "ceil", "runs": [[1, 1, 2]]}, {"mat": "wall", "runs": [[1, 1, 15]]}, {"mat": "wood", "runs": [[1, 1, 171]]}, {"mat": "carpet", "runs": [[1, 1, 1]]}, {"mat": "metal", "runs": [[1, 1, 52], [14, 1, 2], [1, 1, 6], [12, 1, 2], [1, 1, 18], [24, 3, 2], [1, 1, 11], [8, 24, 1], [16, 5, 1], [8, 3, 5], [24, 5, 1]]}, {"mat": "rug", "runs": [[1, 1, 1]]}, {"mat": "quilt", "runs": [[7, 7, 5], [5, 5, 6]]}, {"mat": "white", "runs": [[7, 7, 6], [1, 1, 6], [40, 4, 1], [40, 1, 1], [10, 30, 1], [5, 5, 6], [1, 1, 5], [7, 32, 1], [5, 5, 6]]}, {"mat": "black", "runs": [[1, 1, 289], [24, 5, 1], [24, 1, 1], [24, 5, 1], [24, 1, 1], [10, 30, 1], [1, 1, 30], [7, 48, 1], [7, 43, 1], [7, 48, 1], [7, 17, 1], [7, 31, 1], [7, 51, 1], [7, 28, 1], [7, 25, 1], [7, 26, 1], [7, 33, 1], [5, 5, 6], [7, 15, 2], [7, 21, 1], [7, 33, 1], [7, 32, 1], [1, 1, 6], [5, 5, 6], [8, 14, 1], [5, 5, 6], [8, 14, 1], [14, 5, 5], [1, 1, 6], [7, 72, 1]]}, {"mat": "nbkeys", "runs": [[1, 1, 1]]}, {"mat": "mat", "runs": [[1, 1, 6]]}, {"mat": "rgbfront", "runs": [[1, 1, 1]]}, {"mat": "rgbbase", "runs": [[1, 1, 1]]}, {"mat": "rgbkeys", "runs": [[1, 1, 61]]}, {"mat": "mouse", "runs": [[12, 18, 1]]}, {"mat": "fabric", "runs": [[24, 6, 2], [10, 16, 1], [7, 7, 12]]}, {"mat": "mug", "runs": [[40, 5, 1]]}, {"mat": "coffee", "runs": [[40, 1, 1], [1, 1, 6]]}, {"mat": "books", "runs": [[1, 1, 10]]}, {"mat": "regua", "runs": [[1, 1, 1]]}, {"mat": "board", "runs": [[1, 1, 1]]}, {"mat": "led", "runs": [[1, 1, 6]]}, {"mat": "tower", "runs": [[1, 1, 1]]}, {"mat": "plastic", "runs": [[1, 1, 25]]}, {"mat": "rack", "runs": [[1, 1, 1]]}, {"mat": "crt", "runs": [[1, 1, 1]]}, {"mat": "poster1", "runs": [[1, 1, 1]]}, {"mat": "poster3", "runs": [[1, 1, 1]]}, {"mat": "poster2", "runs": [[1, 1, 1]]}], "nb": [[0.6458749771118164, 0.9704607129096985, -3.188443422317505], [0.9469486474990845, 0.9704607129096985, -3.0392768383026123], [0.9731877446174622, 1.1615279912948608, -3.0922369956970215], [0.6721141338348389, 1.1615279912948608, -3.241403579711914]]},
}

export default cena
