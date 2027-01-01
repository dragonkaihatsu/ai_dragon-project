# 図解動画

| フォルダー | 題名 |
|---|---|
| `1-order` | なぜ英語は順番が大事なの? |
| `2-connect` | つなぐ言葉は1つだけ(for と接続詞) |
| `3-idiom` | 熟語は「小さい言葉の絵」で覚える |
| `4-ing-ed` | 日本人が間違えやすい英語の感覚: -ing と過去分詞 |

フォルダーの中: 完成動画(仮の音声)、`voiceroid台本.txt`(1行が1つの音声)、`script.json`(台本と字幕)、`scenes.js`(図)。
共通: `scene.html`(図の部品)、`build.py`(組み立て)。

## VOICEROIDの声に差しかえる

1. 台本を1行ずつ、別々の wav に書き出す(`01.wav` から順番に)。
2. 動画のフォルダーに `voice/` を作って入れる。表記が必要なら `voice/credit.txt` に1行で書く。
3. `python3 build.py 2-connect` のように実行する。動画の長さは声に合わせて自動で変わる。

必要なもの: Python(numpy, soundfile)、Node.js(playwright)、ffmpeg。仮の音声で作るときは pyopenjtalk-plus。
wav は公開リポジトリに入らないよう、git の対象から外している。

## シリーズ「日本人が間違えやすい英語の感覚」の候補

1本で「なぜ」を1つ。日本語とのずれ → 図 → 問題1つ、の順で作る。

- 否定の質問への Yes / No(Don't you like it?)
- a と the(1つの何か / お互いに分かっている物)
- 英語は「だれが」を省かない
- borrow と lend、come と go(だれから見た動きか)
- will と be going to
- almost と most
