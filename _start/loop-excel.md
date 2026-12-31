---
layout: start
title: "PAD入門6　くり返しを使う：フォルダーの中身を Excel の一覧にする"
short: "くり返しを使う：フォルダーの中身を Excel の一覧にする"
date: 2027-01-01 08:05:00 +0900
step: 6
categories: [start]
summary: "選んだフォルダーのファイル名を、1つずつ Excel に書き出すフローです。For each のくり返しと、Excel のアクションの基本が一度に分かります。"
sources:
  - title: "ループの使い方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-loops"
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "フォルダーのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

ここから、仕事で使える形になります。フォルダーを選ぶと、中のファイルの名前が Excel に1行ずつ並ぶフローです。ファイルの名前を読むだけなので、元のファイルは変わりません。PC に Excel が必要です。

項目の名前は 2612 版の日本語の画面に合わせています。使うアクションは1つずつ 2612 で動かしましたが、設定はこの記事と違います。この手順を通しで動かした確認は、まだしていません。
{: .muted}

## できあがりの形

<ol class="flow">
<li>フォルダーの選択ダイアログを表示<small>調べるフォルダーを選んでもらう</small></li>
<li>フォルダー内のファイルを取得<small>ファイルの一覧を作る</small></li>
<li>Excel の起動<small>空のブックを開く</small></li>
<li>変数の設定<small>書き込む行の番号を 1 にする</small></li>
<li>For each<small>ファイルの数だけくり返す</small></li>
<li class="in">Excel ワークシートに書き込む<small>名前を1つ書く</small></li>
<li class="in">変数を大きくする<small>行の番号を1つ増やす</small></li>
<li>End</li>
</ol>

コンソールの「新しいフロー」で、`ファイル一覧` という名前のフローを作って始めます。

## 作り方

### 1. フォルダーの選択ダイアログを表示

- **ダイアログの説明**：`調べるフォルダーを選んでください`
- **フォルダー選択ダイアログを常に手前に表示する**：オン

選んだフォルダーが `%SelectedFolder%` に入ります。

### 2. フォルダー内のファイルを取得

- **フォルダー**：`%SelectedFolder%`

ほかはそのままです。見つかったファイルが、まとめて `%Files%` に入ります。このような、順番に並んだ値の集まりを「リスト」といいます。

### 3. Excel の起動

- **Excel の起動**：空のドキュメントを使用（そのままで大丈夫です）

開いた Excel は `%ExcelInstance%` という名前で覚えられます。このあとのアクションは、この名前で「どの Excel か」を見分けます。

### 4. 変数の設定

- **変数**：`NewVar` と出ているところを押して、`RowNumber` に変えます。
- **値**：`1`

### 5. For each

- **反復処理を行う値**：`%Files%`

{% include shot.html file="features/loops/01-for-each.webp" alt="「For each」の設定画面" w="658" h="314" %}

For each と End の間に置いたものが、ファイルの数だけくり返されます。いま順番が来ているファイルは `%CurrentItem%` に入ります。

### 6. Excel ワークシートに書き込む（For each の中）

左の一覧から、For each と End の間へドラッグします。少し右に下がって並べば、中に入っています。

{% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="「Excel ワークシートに書き込む」の設定画面" w="618" h="468" %}

- **Excel インスタンス**：`%ExcelInstance%`
- **書き込む値**：`%CurrentItem.Name%`
- **書き込みモード**：指定したセル上
- **列**：`A`
- **行**：`%RowNumber%`

`%CurrentItem.Name%` の `.Name` は、「そのファイルの名前だけ」という意味です。

### 7. 変数を大きくする（For each の中）

6のすぐ下、End の上へドラッグします。

- **変数名**：`%RowNumber%`
- **大きくする数値**：`1`

これがないと、全部のファイル名が1行目に上書きされてしまいます。

## 動かす

1. ファイルがいくつか入ったフォルダーを、先に決めておきます。最初は、10個くらいのフォルダーがおすすめです。
2. 「実行」を押し、そのフォルダーを選びます。
3. Excel の A 列に、ファイル名が上から並べば成功です。動いている間は、Excel に触らずに待ちます。
4. 残したいときは、Excel で名前を付けて保存します。このフローは保存まではしません。

最後に、フロー デザイナーの「保存」でフローを保存します。

## うまくいかないとき

- **1行しか書かれていない**：「変数を大きくする」が、For each の外に出ていないかを見ます。
- **フォルダーを選ばずに閉じたら止まった**：次のアクションに渡すフォルダーがないためです。もう一度動かして、フォルダーを選びます。5回目の「キャンセル」の If を足すと、止まらずに終われます。
- **Excel に何も書かれない**：選んだフォルダーに、ファイルが直接入っているかを見ます。中のフォルダーは、「サブフォルダーを含める」をオンにすると対象になります。
- **Excel の書き込みで止まる**：Excel にお知らせの画面が出ていたら閉じて、もう一度動かします。[Excel の読み書きに失敗する]({{ '/errors/excel-busy/' | relative_url }})

## やってみよう

- 「ファイル フィルター」を `*.pdf` に変えると、PDF だけの一覧になります。
- 「変数を大きくする」のすぐ上に、「Excel ワークシートに書き込む」をもう1つ置きます。列を `B`、行を `%RowNumber%`、書き込む値を `%CurrentItem.LastModified%` にすると、更新した日時も並びます。

## もっとくわしく

- [フォルダーの中のファイルを順に処理する]({{ '/recipes/file-loop-folder/' | relative_url }})：処理が終わったファイルを移す方法
- [Excel を1行ずつ処理する]({{ '/recipes/excel-loop-rows/' | relative_url }})：こんどは Excel から読み取る側
- [Excel のアクション]({{ '/features/pad-actions-excel/' | relative_url }})：全部の設定画面
