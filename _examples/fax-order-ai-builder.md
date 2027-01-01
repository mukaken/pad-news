---
layout: post
title: "FAX の注文書を AI Builder で読み取って、受注の一覧に入れる"
date: 2027-01-01 11:42:00 +0900
ai: "AI Builder"
categories: [examples]
summary: "自社の書式の注文書を AI に覚えさせ、手書きの品番と数量を読み取ります。自信の低い読み取りと、商品マスターにない品番は、人の確認に回します。"
sources:
  - title: "AI Builderのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/aibuilder"
  - title: "文書を読み取るモデルの作り方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/ai-builder/create-form-processing-model"
  - title: "対応する言語とファイルの条件（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/ai-builder/form-processing-model-requirements"
  - title: "文書の読み取りのよくある質問（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/ai-builder/form-processing-faq"
  - title: "クラウドフローでの使い方と、信頼度の説明（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/ai-builder/form-processing-model-in-flow"
  - title: "読み取った結果の場所（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/ai-builder/predict-action-pwr-automate"
  - title: "AI Builder のライセンスと消費量（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/ai-builder/administer-licensing"
  - title: "AI Builder クレジットの終了（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/ai-builder/endofaibcredits"
  - title: "地域ごとの提供状況（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/ai-builder/availability-region"
  - title: "Power Automate の料金（Microsoft）"
    url: "https://www.microsoft.com/ja-jp/power-platform/products/power-automate/pricing"
---

得意先に自社の注文書を配り、FAX で返してもらう形は、今も残っています。書式が決まっているので、AI に「どこに何が書いてあるか」を覚えさせやすい仕事です。Microsoft の AI Builder を使うと、読み取りと一緒に「どのくらい自信があるか」も返ってきます。自信の低いものだけを人が直す形にできます。

{% include example-note.html %}

## これまでの仕事

1. FAX の紙を集める、または複合機から届いた PDF を開く
2. 手書きの品番、数量、希望日を読んで、受注の一覧に打つ
3. 品番が商品マスターにあるかを調べ、読めない字は得意先に電話する

## できあがりの流れ

<ol class="flow">
<li>Excel ワークシートから読み取る<small>商品マスターを読む</small></li>
<li>フォルダー内のファイルを取得<small>FAX の PDF を集める</small></li>
<li>For each<small>PDF の数だけくり返す</small></li>
<li class="in">ファイルを Base64 に変換する<small>PDF を文字の形にする</small></li>
<li class="in">ドキュメントの処理 (プレビュー)<small>AI Builder が項目を読み取る</small></li>
<li class="in">Loop<small>明細を1行ずつ確かめて、一覧に書く</small></li>
<li class="in">ファイルの移動<small>「処理済み」か「要確認」に移す</small></li>
</ol>

## 使う AI と費用

AI Builder の、自分で作る文書処理モデルを使います。PAD の **ドキュメントの処理 (プレビュー)** は、2611 で入ったアクションです。**プレビューなので、Microsoft は本番の業務での利用を想定していません**。本番で使うなら、この記事の最後の「本番で使うなら」を見てください。

| かかるもの | 金額（2027年1月1日に公式ページで確認） |
|---|---|
| Power Automate Premium | 1人あたり月2,248円（年払い、税別） |
| 読み取り | 1ページにつき 8 Copilot クレジット。従量課金では1クレジット0.01ドルなので、1ページ0.08ドル |

- 契約の期間が残っている AI Builder クレジットがあれば、先にそちらが使われます。その場合は1ページ 100 AI Builder クレジットです。
- どちらのクレジットもないと、読み取りは止まります。
- モデルを作ることと、作る画面で試すことには、クレジットはかかりません。

文書処理モデルは、日本の地域では正式版として提供されています。日本語と手書きにも対応しています。

## 用意するもの

- **Premium のアカウント**：管理者が Copilot を有効にしておく必要もあります。
- **注文書の見本を5枚以上**：同じ書式で、実際に書き込まれたものです。画質が悪いなら、15枚から20枚がすすめられています。
- **注文書の書式**：明細は5行まで、のように行の数を決めておくと、項目を作りやすくなります。
- **フォルダー**：`C:\注文\未処理`、`C:\注文\処理済み`、`C:\注文\要確認`
- **Excel**：`C:\注文\商品マスター.xlsx`（見出しは 品番、商品名）と `C:\注文\受注一覧.xlsx`（見出しは ファイル名、注文番号、得意先、希望日、品番、数量、印、確認した人）。受注一覧の注文番号と品番の列（B列とE列）は、先にセルの書式を「文字列」にします。先頭の0が消えるのを防ぐためです。

## 作り方

### 1. 書式を AI に覚えさせる

Power Automate の Web の画面で作ります。

1. 左のメニューの「詳細」から「AI ハブ」を開き、「AI モデル」で「ドキュメントからカスタム情報を抽出する」を選びます（メニューの日本語の名前は、少し違うことがあります）。
2. 文書の種類は、固定のテンプレート（Fixed template documents）を選びます。
3. 読み取る項目を作ります。あとで PAD から使いやすいように、英数字の名前にします。

   | 項目 | 名前 |
   |---|---|
   | 注文番号 | `OrderNo` |
   | 得意先 | `Customer` |
   | 希望日 | `DueDate` |
   | 品番（1行目から5行目） | `Item1` から `Item5` |
   | 数量（1行目から5行目） | `Qty1` から `Qty5` |

4. 見本を5枚以上入れて、どこに何が書いてあるかを囲んで教えます。
5. トレーニングをして、クイック テストで1枚試し、**公開**します。

得意先ごとに書式が違うときは、書式ごとに「コレクション」を分け、それぞれに5枚以上の見本を入れます。

### 2. PAD で読み取る

1. **Excel の起動** と **Excel ワークシートから読み取る** で商品マスターを読み、結果を `Products` にします。「範囲の最初の行に列名が含まれています」をオンにします。取得する形式は「プレーン テキスト」にして、品番を文字のまま読みます。受注一覧も別のインスタンスで開いておきます。
2. **フォルダー内のファイルを取得**：`C:\注文\未処理` の `*.pdf` を集めます。
3. **For each**：`%Files%` を1つずつ処理します。変数名を `OrderFile` に変えます。
4. **ファイルを Base64 に変換する**：`%OrderFile.FullName%` を入れます。
5. **ドキュメントの処理 (プレビュー)**：「AI Builder モデル」で公開したモデルを選び、「フォームの種類」は PDF、「フォーム」に `%Base64Text%` を入れます。

   {% include shot.html file="features/ai-builder/05-process-documents.webp" alt="「ドキュメントの処理 (プレビュー)」の設定画面。「AI Builder モデル」「フォームの種類」「フォーム」の3つの欄" w="582" h="393" %}

6. **ここで一度動かし、変数 `%ProcessDocumentsResponse%` の中身を開きます**。PAD 2.74 で手書きの書類を読んだときは、項目の値が次の場所に入っていました。

   ```text
   %ProcessDocumentsResponse['responsev2']['predictionOutput']['labels']['OrderNo']['text']%
   ```

   公式の説明にあるクラウドフローの例では、最後が `['value']` です。`['text']` が空なら、こちらを試します。信頼度は、同じ項目の中の `confidence` にあるはずです（公式の説明に、PAD での正確な場所は書かれていません）。**明細に空欄のある注文書でも動かし**、書いていない欄がどう返るかを見ておきます。項目そのものが返らないなら、下の式はその行でエラーになります。

7. **変数の設定**：`Labels` に `%ProcessDocumentsResponse['responsev2']['predictionOutput']['labels']%` を入れます。あとの式が短くなります。

### 3. 明細を1行ずつ確かめて書く

くり返しの前に、次を置きます。

1. **変数の設定** を3つ：`NeedCheck` に `0`、`RowCount` に `0`、`HeadNote` に空（`%""%`）を入れます。
2. **If**：`Labels` の `OrderNo`、`Customer`、`DueDate` の `confidence` のどれかが `0.8` より小さければ、`HeadNote` に `注文番号、得意先、希望日を確認。` を入れます。

次に **Loop** を置きます。開始値 `1`、終了 `5`、増分 `1`、変数は `%LoopIndex%` です。中の手順は次のとおりです。

1. **変数の設定** を2つ：`ItemKey` に `Item%LoopIndex%`、`QtyKey` に `Qty%LoopIndex%` を入れます。
2. **変数の設定** を2つ：`ItemCode` に `%Labels[ItemKey]['text']%`、`Qty` に `%Labels[QtyKey]['text']%` を入れます。
3. **If** を2つ重ねます。`%ItemCode%` も `%Qty%` も空なら、書いていない行なので、**次のループ** に進みます。片方だけ空なら、読めていない行なので、先に進みます。
4. **変数の設定**：`Note` に `%HeadNote%` を入れます。
5. **If**：`%Labels[ItemKey]['confidence']%` か `%Labels[QtyKey]['confidence']%` が `0.8` より小さければ、`Note` に `読み取りの自信が低い。` を足します。
6. **If**：`%ItemCode%` が空なら、`Note` に `品番が読めない。` を足します。空でなければ（**Else**）、**データ テーブル内で検索または置換する** で、`%Products%` の「品番」の列から `%ItemCode%` を探します。「セルの内容が完全に一致する」をオンにします。見つかった数は `%DataTableMatches.RowsCount%` です。`0` なら、`Note` に `品番がマスターにない。` を足します。
7. **If**：`%Qty%` が空なら、`Note` に `数量が読めない。` を足します。
8. **Excel ワークシートに書き込む**：受注一覧の最初の空の行に、次の1行を書きます。

   ```text
   %{[OrderFile.Name, Labels['OrderNo']['text'], Labels['Customer']['text'], Labels['DueDate']['text'], ItemCode, Qty, Note]}%
   ```

9. **変数を大きくする**：`RowCount` に `1` を足します。
10. **If**：`%Note%` が空でなければ、`NeedCheck` を `1` にします。

Loop が終わったら、次を置きます。

1. **If**：`%RowCount%` が `0` なら、ファイル名と、印の列に `明細が読めない。` を入れた1行を書き、`NeedCheck` を `1` にします。読めなかった FAX が、何も残さずに「処理済み」へ行くのを防ぎます。

   ```text
   %{[OrderFile.Name, '', '', '', '', '', '明細が読めない。']}%
   ```

2. **Excel の保存**：ファイルを移す前に保存します。
3. **ファイルの移動**：`NeedCheck` が `1` なら `要確認`、それ以外は `処理済み` に移します。移動先に同じ名前のファイルがあると、既定の設定では移りません。複合機が同じ名前を付けることがあるなら、[請求書の記事]({{ '/examples/invoice-to-excel/' | relative_url }})のように、先に名前へ日時を足します。

全部の PDF が終わったら、2つの Excel を閉じます。

`0.8` は、始めるときの目安として当サイトが置いた数字です。公式の説明では、信頼度は0から1で、1に近いほど確かだとされています。使いながら、見逃しが多ければ上げ、確認が多すぎれば下げます。

## 人が確かめるところ

- **印の付いた行は、FAX の画像を見て直します**。読めない字は、これまでどおり得意先に確かめます。
- **数量は、印がなくても全部見ます**。「1」と「7」を間違えても、信頼度が高いことがあります。公式の説明にも、0 と O、1 と l などを取り違えることがあると書かれています。
- **出荷の指示は、「確認した人」に名前が入った行だけ**にします。
- 最初の1か月は、全部の行を人が見て、間違いの多い項目を調べます。見本を足して学習し直すと、良くなることがあります。

## AI に渡るデータ

注文書の画像が、会社の Power Platform 環境の中の AI Builder に送られます。モデルは環境と同じ地域に置かれるので、日本の環境なら日本のデータセンターです。外の会社の AI を新しく契約しなくてよいのが、この方法の利点です。

## 本番で使うなら

PAD のアクションはプレビューですが、AI Builder の文書処理モデルは正式版で、クラウドフローから **Process documents** というアクションで使えます。同じモデルを使い、次のように分けます。

1. 複合機から SharePoint や OneDrive に届いた PDF を、クラウドフローで読み取る
2. 結果を Excel や SharePoint の一覧に書く
3. 販売管理ソフトへの入力のように、画面の操作が要るところだけを PAD に任せる

## つまずきやすいところ

- **モデルが一覧に出てこないときは、公開したかを見ます**。トレーニングだけでは使えません。フローとモデルが同じ環境にあるかも見ます。
- **1つの PDF に注文書が2枚入っていると、正しく読めません**。公式の説明でも、1枚ずつ別のファイルにするよう案内されています。
- **数量は文字で返ります**。計算に使う前に「テキストを数値に変換」を通します。
- **書式を変えたら、見本を足して学習し直します**。

## 関連する記事

- [PADのアクション一覧　AI Builder・ローカル LLM・コグニティブ]({{ '/features/pad-actions-ai/' | relative_url }})
- [2つの表を突き合わせる（VLOOKUP の代わり）]({{ '/recipes/excel-lookup/' | relative_url }})
- [Excel の最後の行の下に1行追記する]({{ '/recipes/excel-append-row/' | relative_url }})
- [画面や画像の文字を OCR で読み取る]({{ '/recipes/app-ocr-read/' | relative_url }})
- [Excel の一覧を Web の入力フォームに1件ずつ入れる]({{ '/recipes/web-form-from-excel/' | relative_url }})
