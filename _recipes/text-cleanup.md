---
layout: post
title: "余分な空白や改行を取り除く"
date: 2026-12-25 16:19:00 +0900
group: text
categories: [recipes]
summary: "前後の空白、途中の空白、改行、全角の英数字をそろえます。突き合わせの前に入れておくと、不一致が減ります。"
sources:
  - title: "テキストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "スクリプトのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

コピーした文字や OCR の結果には、見えない空白や改行が混ざります。比べたり検索したりする前に、形をそろえます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

**前後の空白だけを消す**

1. **テキストを整える**：「整えるテキスト」に変数を入れます。「整える対象」は「先頭と末尾の空白文字」のままです。結果は `%TrimmedText%` に入ります。
   {% include shot.html file="features/text/05-trim-text.webp" alt="「テキストを整える」の設定画面" w="620" h="335" %}

**途中の空白も改行も全部消す**

1. **テキストを置換する**：「解析するテキスト」に変数、「検索するテキスト」に `\s+` を入れます。
   {% include shot.html file="features/text/16-replace-text.webp" alt="「テキストを置換する」の設定画面" w="620" h="570" %}
2. 「検索と置換に正規表現を使う」をオンにします。
3. 「置き換え先のテキスト」に `%""%` を入れます。これは「何もない文字」という意味です。結果は `%Replaced%` に入ります。

## よく使う置き換え

| したいこと | 検索するテキスト | 置き換え先のテキスト |
|---|---|---|
| 空白と改行を全部消す | `\s+` | `%""%` |
| 続いた空白を1つにする | `[ 　]+` | `%" "%` |
| 改行を消して1行にする | `[\r\n]+` | `%""%` |
| 数字以外を全部消す | `[^0-9]` | `%""%` |

どれも「検索と置換に正規表現を使う」をオンにして使います。

## 全角の英数字を半角にする

PAD に専用のアクションはありません。**PowerShell スクリプトの実行** で、次のコードを使う方法があります。`%Text%` は元の文字の変数です。

```powershell
$t = @'
%Text%
'@
Write-Output $t.Normalize([Text.NormalizationForm]::FormKC)
```

結果は `%PowershellOutput%` に入り、最後に改行が付くことがあります。「テキストを整える」を続けて使います。半角のカタカナは全角に、`①` は `1` に変わる点に気をつけます。

## つまずきやすいところ

- **「置き換え先のテキスト」は、空のままにせず `%""%` を入れます**。必ず入力する欄だからです。
- **「検索と置換に正規表現を使う」がオフだと、`\s+` という文字そのものを探します**。何も変わらないときは、ここを見ます。
- **元の変数の中身は変わりません**。次のアクションでは、結果の変数のほうを使います。
- PowerShell のコードは、`@'` のあとと `'@` の前で必ず改行し、`'@` は行の先頭に置きます。こう書くと、元の文字に `'` が入っていても、そのまま文字として扱われます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})
- [PADのアクション一覧　スクリプト]({{ '/features/pad-actions-scripting/' | relative_url }})

## 関連するレシピ

- [2つの表を突き合わせる（VLOOKUP の代わり）]({{ '/recipes/excel-lookup/' | relative_url }})
- [文章の中から電話番号や請求番号を抜き出す]({{ '/recipes/text-regex-extract/' | relative_url }})
- [番号を0で埋める・金額をコンマ区切りにする]({{ '/recipes/text-number-format/' | relative_url }})

## 関連するエラー

- [テキストを有効な数値に変換できません]({{ '/errors/number-convert/' | relative_url }})
- [正規表現が有効ではありません]({{ '/errors/regex-invalid/' | relative_url }})
- [PowerShell スクリプトを実行できませんでした]({{ '/errors/powershell-failed/' | relative_url }})
