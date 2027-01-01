# 図解動画「なぜ英語は順番が大事なの?」

- `why-order.mp4` … 完成動画(仮の音声つき)
- `voiceroid台本.txt` … VOICEROIDに貼る台本。1行が1つの音声(全21行)
- `voiceroid台本(名前つき).txt` … 「先生＞」「生徒＞」つき。声の名前に置きかえて使う
- `script.json` … 台本と字幕 / `scene.html` … 図 / `build.py` … 組み立て

## VOICEROIDの声に差しかえる

1. 台本を1行ずつ、別々の wav に書き出す(`01.wav` 〜 `21.wav`)。
2. `voice/` に入れる。表記が必要なら `voice/credit.txt` に1行で書く。
3. `python3 build.py` を実行する。動画の長さは声に合わせて自動で変わる。

必要なもの: Python(numpy, soundfile)、Node.js(playwright)、ffmpeg。仮の音声で作るときは pyopenjtalk-plus。
wav は公開リポジトリに入らないよう、git の対象から外している。
