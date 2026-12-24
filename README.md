# PAD News（GitHub Pages 用）

Power Automate for desktop のニュースを日本語でまとめる静的サイトです。Jekyll で作ってあり、GitHub Pages に置くだけで公開できます（ビルドの設定や GitHub Actions は不要です）。

## フォルダーの中身

| 場所 | 役割 |
|---|---|
| `_config.yml` | サイト名、公開URL、分類の名前 |
| `_posts/` | 記事。1記事1ファイル（Markdown） |
| `_templates/` | 記事のひな形（サイトには出ません） |
| `_layouts/` `_includes/` | ページの枠 |
| `assets/css/style.css` | 見た目 |
| `index.html` | 新着10本の一覧（分類で絞り込み可） |
| `archive.html` | 過去の記事（11本目より前）。記事を足すと自動で移ります |
| `_features/` | PAD の機能一覧の記事。ニュースとは別で、トップや過去の記事には出ません |
| `features.html` | 機能一覧の記事を並べるページ（`/features/`） |
| `categories.html` `about.md` `404.html` | 分類ページ、このサイトについて、404 |

RSS（`feed.xml`）は自動で作られます。

## 記事を追加する

1. `_templates/release-template.md`（リリース用）か `news-template.md`（その他）をコピーします。
2. `_posts/` に `年-月-日-英数字の名前.md` で保存します。例：`_posts/2026-12-17-pad-2612-release.md`
3. 先頭の `---` で囲まれた部分を書き換えます。
   - `title`：タイトル
   - `date`：日時（`+0900` は日本時間の意味）
   - `categories`：`release` / `blog` / `docs` / `roadmap` / `tips` のどれか
   - `summary`：一覧に出る要約
   - `sources`：出典（タイトルとURL）。いくつでも書けます
4. 下に本文を Markdown で書きます。
5. GitHub に保存（コミット）すると、1〜2分でサイトに反映されます。

GitHub のサイト上で「Add file → Create new file」を使えば、ブラウザだけで追加できます。

未来の日付の記事は、その日時になるまで表示されません（GitHub Pages が次にビルドしたときに出ます）。

## 初めて公開するとき

1. GitHub で新しいリポジトリを作ります（例：`pad-news`、公開＝Public）。
2. このフォルダーの中身をすべてリポジトリに入れます。
3. `_config.yml` の `url` と `baseurl` を書き換えます。
   - `https://ユーザー名.github.io/pad-news/` なら `url: "https://ユーザー名.github.io"`、`baseurl: "/pad-news"`
4. リポジトリの Settings → Pages で、Source を「Deploy from a branch」、Branch を `main` と `/ (root)` にして保存します。
5. 数分後、Settings → Pages に表示されるURLで見られるようになります。

## メールアドレスを出さないために

- サイトのファイルにはメールアドレスを書いていません。`_config.yml` の `author` も表示名だけです。
- 公開リポジトリでは、コミットの記録に作者のメールアドレスが残ります。GitHub の Settings → Emails で「Keep my email addresses private」をオンにし、コミットには GitHub が用意する `ユーザーID+ユーザー名@users.noreply.github.com` のアドレスを使ってください。「Block command line pushes that expose my email」もオンにしておくと安心です。
- お問い合わせ先は、メールではなくリポジトリの Issues にしています（`about.md`）。

## 手元で表示を確かめたいとき（任意）

Ruby が入っていれば、このフォルダーで次を実行して http://localhost:4000/pad-news/ を開きます。

```
bundle install
bundle exec jekyll serve
```
