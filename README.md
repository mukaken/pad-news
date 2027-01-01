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
| `_start/` `_en_start/` | 入門の記事（日本語と英語、同じファイル名）。ニュースとは別で、トップや過去の記事には出ません |
| `_data/plans.yml` `_includes/plan-*.html` | 機能の記事とレシピに付ける、必要なプランの印 |
| `start.html` `en/start.html` `_layouts/start.html` | 入門の目次（`/start/` `/en/start/`）と、各回のページの枠 |
| `actions.html` `en/actions.html` `_includes/action-dict.html` `_data/actions.yml` | アクション辞典（`/actions/` `/en/actions/`）。中身は全部 `_data/actions.yml` にあります |
| `_errors/` | エラー逆引き集の記事。ニュースとは別で、トップや過去の記事には出ません |
| `errors.html` `assets/js/error-search.js` | エラー逆引き集の一覧と、エラーの文で探す欄（`/errors/`） |
| `_recipes/` | 逆引きレシピの記事。ニュースとは別で、トップや過去の記事には出ません |
| `recipes.html` | 逆引きレシピを分野ごとに並べるページ（`/recipes/`） |
| `_examples/` `_en_examples/` | AIとPADの活用例（日本語と英語、同じファイル名）。ニュースとは別で、トップや過去の記事には出ません |
| `examples.html` `en/examples.html` `_includes/example-*.html` | 活用例の一覧と、AI ごとの違いの表（`/examples/` `/en/examples/`）、記事の最初に出す注意書き |
| `quiz.html` `assets/quiz/` | 練習問題のページ（`/quiz/`）。問題は `assets/quiz/questions.json` にあり、直すときは `id` と選択肢の順番を変えません |
| `search.html` `en/search.html` `assets/js/site-search.js` | サイト内検索のページ（`/search/` `/en/search/`）と、その動き |
| `search.json` `en/search.json` `_includes/search-index.html` | 検索の索引。全部の記事から自動で作られます |
| `sitemap.xml` | 検索サイトに渡すページの一覧。自動で作られます |
| `_includes/seo.html` | 検索サイト向けの題名、説明、正規のアドレス、構造化データと、リンクを共有したときの画像の指定 |
| `assets/img/share/` | リンクを X などで共有したときに出る画像（1200×630）。`og-ja.png` が日本語のページ、`og-en.png` が英語のページ用です |
| `categories.html` `about.md` `404.html` | 分類ページ、このサイトについて、404 |
| `_en_news/` `_en_features/` `_en_recipes/` `_en_errors/` | 英語版の記事。日本語の記事と同じファイル名です |
| `assets/quiz/questions.en.json` | 練習問題の英語版。`questions.json` と同じ `id`、同じ順番、同じ答えの位置です。片方を直したら、もう片方も直します |
| `en/` | 英語版の固定ページと RSS（`/en/`） |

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

## 英語版を追加する

1. 日本語の記事が `_posts/` なら `_en_news/`、`_features/` なら `_en_features/`、`_recipes/` なら `_en_recipes/`、`_errors/` なら `_en_errors/` に、**同じファイル名**で英語の記事を置きます。
2. `date`、`categories`、`group` は日本語の記事と同じにします。`title`、`summary`、`version`、`sources` の題名は英語にします。
3. 記事の中のサイト内リンクは `/en/` で始めます（例：`/en/features/pad-features-console/`）。画像は日本語版と同じファイルを使います。
4. アドレスがそろうと、右上の「English」「日本語」で互いに行き来できます。英語版がない記事の「English」は、英語版のトップに移ります。

`_config.yml` の `category_labels` に分類を足したら、`category_labels_en` にも同じキーで足します。

## 入門の回を足す、順番を変える

1. `_start/` と `_en_start/` に、同じファイル名で置きます。`layout: start`、`categories: [start]` にします。
2. 並ぶ順番は `date` の順です。`step` には何回目かの数字、`short` には目次に出す短い題名を書きます。間に足したときは、後ろの回の `step`、`title` の番号、本文の「4回目」のような書き方も直します。
3. 英語の記事から、日本語にしかないかもしれない記事へつなぐときは、`{% include en-link.html to="/recipes/excel-loop-rows/" text="..." %}` を使います。英語版があれば英語版へ、なければ「(in Japanese)」を付けて日本語版へつなぎます。

## AIとPADの活用例を足す

1. `_examples/` と `_en_examples/` に、同じファイル名で置きます。`categories: [examples]` にし、`ai` に使う AI の名前を書きます（一覧に出ます）。並ぶ順番は `date` の順です。
2. 最初の説明のあとに `{% include example-note.html %}` を置きます。「実際の事例ではない」「通しで動かしていない」という注意書きが出ます。動かして確かめた記事では、代わりに何をどこまで確かめたかを書きます。
3. `_data/plans.yml` の `examples` に1つ足します。
4. 実際の会社の名前、確かめていない効果や時間の短縮は書きません。AI に何のデータが渡るか、人がどこを確かめるかを、必ず書きます。
5. AI のモデルの名前と料金はよく変わります。直したら、`examples.html` と `en/examples.html` の表と、表の上の日付も直します。

## 必要なプランの印を付ける

機能の記事とレシピの「無料版でOK」「一部Premiumが必要」「Premiumが必要」の印は、`_data/plans.yml` にまとめて書いてあります。記事の題名や先頭の部分には書きません。

1. 記事を足したら、`_data/plans.yml` の `features` か `recipes` に、ファイル名（`.md` なし）で1つ足します。日本語と英語の記事に同時に付きます。書き忘れても、印が出ないだけです。
2. 記事の中の見出しに付けるときは、見出しの下に `{% include plan-line.html plan="paid" text="短い説明" %}` を置きます。`plan` は `free`、`mixed`、`paid`、`unclear`（公式ページに記載なし）のどれかです。
3. 公式ページに書かれていないものは「無料版でOK」にしません。Premium のほかのライセンス（Process、Hosted Process、クレジットなど）が要るときは、`note` か `text` に書きます。「有料記事」と読まれないように、印や説明には「有料」と書かず、プランの名前を書きます。Excel など、ほかの製品が要るときは `needs` と `needs_en` に書きます。
4. 全部を公式ページで確かめ直したら、`checked` の日付を変えます。

## アクション辞典を直す

`/actions/` と `/en/actions/` は、`_data/actions.yml` から自動で作られます。ページの個数の表示も自動で変わります（トップページと、ページの説明文にある「483個」は手で直します）。

1. アクションの名前や説明が変わったら、`id` で探して `ja`（日本語の名前）、`en`（英語の名前）、`d` と `d_en`（一覧に出す説明）、`more` と `more_en`（開くと出る続き）を直します。機能の記事の説明とは別のファイルなので、両方を直します。
2. 探しても出てこない言葉があれば、`k`（日本語、「、」で区切る）と `k_en`（英語、「,」で区切る）に足します。この言葉は画面には出ません。「コピー」と「複製」のように、どのアクションにも共通する言い換えは、`assets/js/action-search.js` の `SAME` に足します。
3. アクションを足すときは、同じグループの中に1つ分を写して書き換えます。`id` はアドレスの `#` のうしろに使うので、ほかと重ならない英小文字にし、あとから変えません。
4. `plan` は `free`、`paid`、`unclear` のどれかです。`unlisted` は公式の一覧にないもの、`hidden` はアプリの一覧に出ないもの、`retired` はつなぐ先のサービスが終わったもの、`connector` はコネクタの操作に付けます。
5. レシピを足したら、使うアクションの `recipes` にファイル名（`.md` なし）を足します。

Microsoft の説明文は写さず、自分の言葉で書きます。

## サイト内検索と、検索サイト向けの情報

**ふだんの作業はありません。** 記事やページを足したり直したりすると、検索の索引（`search.json`）もサイトマップ（`sitemap.xml`）も、次のビルドで自動で新しくなります。新しいコレクション（`_config.yml` の `collections`）を足しても同じです。

記事を書くときに気を付けること：

- `title` と `summary`（固定ページは `description`）は、検索サイトの結果にそのまま出ることがあります。ほかのページと同じ文にしないでください。
- 公開した記事の中身を大きく直したときは、先頭の部分に `last_modified_at: 2027-01-15 10:00:00 +0900` のように直した日時を足します。サイトマップと記事の情報に、直した日として出ます。誤字だけの修正では足しません。
- 検索サイトにもサイト内検索にも出したくないページには、`noindex: true` を足します。
- 新しい `categories` の種類を足したら、`assets/js/site-search.js` の `kinds`（日本語と英語）に名前を足します。ニュースの分類なら `NEWS` にも足します。足し忘れても検索はできますが、種類の名前が英数字のまま出ます。

検索はブラウザーの中だけで動き、入れた言葉をどこにも送りません。外部のサービスも使っていません。検索ページのアドレスの `#q=` のうしろに言葉が入るので、そのアドレスを人に送ると同じ結果を見せられます。

## アクセス解析

- Cloudflare Web Analytics（無料、Cookie なし）で、ページごとの閲覧数と、どこから来たかを数えています。結果は Cloudflare にサインインして「Web Analytics」で見ます。見られるのは過去6か月分です。
- タグは `_includes/analytics.html` で、`_layouts/default.html` から全ページに入ります。トークンは `_config.yml` の `cloudflare_analytics_token` です。空にすると、タグは出なくなります。手元のプレビューでも出ません。
- 読む人への説明は `about.md` と `en/about.md` の「アクセス解析」です。やめるときは、その説明も消します。
- 広告をブロックする機能を使っている人の閲覧は、数えられないことがあります。

## お問い合わせのページ

- ページは `contact.md` と `en/contact.md`、送り方の2つの枠は `_includes/contact-ways.html` です。どのページの下からも行けます（`_includes/footer.html`）。
- **Google フォーム**：日本語と英語で1つのフォームです。内容は公開されず、フォームの「回答」で読めます。フォームを作り直したら、`_config.yml` の `contact_form` の `url` と `page_entry`（「ページのアドレス」の質問の番号）を直します。番号は、フォームのメニューの「事前入力したリンクを取得」で作ったアドレスの `entry.` のうしろの数字です。
- **GitHub の Issues**：入力フォームは `.github/ISSUE_TEMPLATE/` の4つ（日本語2つ、英語2つ）です。`main` に入ると使えるようになります。ファイル名を変えたら、`_includes/contact-ways.html` のリンクも直します。

## 検索サイトに登録する（公開したあとに1回だけ）

登録しなくても、ほかのサイトからリンクされれば見つかることがありますが、登録すると早く確実に伝わります。

1. [Google Search Console](https://search.google.com/search-console) に Google アカウントでサインインし、「URL プレフィックス」に `https://mukaken.github.io/pad-news/` を入れます。
2. 所有権の確認で「HTML タグ」を選び、出てきたタグの `content="..."` の中身だけを、`_config.yml` の `webmaster_verifications` の `google` に入れてコミットします。
3. 1〜2分待ってサイトに反映されたら、Search Console で「確認」を押します。この文字は、あとからも消さないでください。
4. 「サイトマップ」に `sitemap.xml` を入れて送信します。
5. Bing にも載せるなら、[Bing Webmaster Tools](https://www.bing.com/webmasters) で、Search Console から取り込むか、同じように `bing` に文字を入れて確認します。

`robots.txt` は置いていません。検索サイトが見るのは `https://mukaken.github.io/robots.txt` だけで、このリポジトリからは置けないためです。ない場合は「全部見てよい」という扱いになります。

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
- お問い合わせ先は、メールではなく、お問い合わせのページ（`/contact/`）の Google フォームと Issues にしています。

## 手元で表示を確かめたいとき（任意）

Ruby が入っていれば、このフォルダーで次を実行して http://localhost:4000/pad-news/ を開きます。

```
bundle install
bundle exec jekyll serve
```

## コピーして PAD に貼れるフロー

逆引きレシピの上のほうに出る「フローをコピー」ボタンの中身です。レシピの本文は変えずに、次のファイルだけで決まります。

- `_includes/flows/ja/` と `_includes/flows/en/`：フローの文字（レシピと同じファイル名の `.txt`）
- `_data/flows.yml`：レシピごとの説明と、フローがいくつかに分かれるときの順番
- `_data/flow_checks.yml`：PAD に貼り付けて確かめたかどうか。確かめていないフローは書かない

メールアドレスは `example.com` のものだけを使い、パスワードは書きません。アクションの書き方は、[PAD Robin Action Knowledge Base](https://github.com/JoeG592/pad-robin-action-kb)（Joe Green、CC BY 4.0）を参考にし、値と組み合わせを変えています。
