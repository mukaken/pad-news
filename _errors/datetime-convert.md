---
layout: post
title: "指定されたテキスト値を有効な datetime に変換できません"
date: 2026-12-25 16:44:00 +0900
group: data
categories: [errors]
summary: "「2026年12月25日」や「20261225」を日時に変えられないとき。カスタム形式の書き方と、和暦の扱いです。"
messages:
  - "指定されたテキスト値を有効な datetime に変換できません。"
sources:
  - title: "文字を日時に変える（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-text-datetime"
  - title: "EXE の作業フォルダーと和暦の変換（note・keitafukui さん、2025年4月）"
    url: "https://note.com/keitafukui/n/n5c72ef17d5e0"
---

「テキスト値を日時の値に変換」が、渡された文字を日時として読めなかったときのエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- 指定されたテキスト値を有効な datetime に変換できません。

## 考えられる原因と直し方

1. **決まった形ではない。** `20261225` のような形は、そのままでは読めないことがあります。「日付はカスタム書式で表されます」をオンにし、「カスタム形式」に文字の並びを書きます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-text-datetime)〕
   - `20261225` → `yyyyMMdd`
   - `2026年12月25日` → `yyyy年MM月dd日`
   - `2026/12/25 9:05` → `yyyy/MM/dd H:mm`
2. **大文字と小文字を間違えている。** 月は `MM`、分は `mm`、24時間の時は `HH` です。`mm` と `MM` を逆にすると、読めないか、違う日時になります。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-text-datetime)〕
3. **桁の数が合わない。** `1月5日` は `M` と `d` を1つずつにします。`MM` と `dd` は、`01` や `05` のように2桁のときの書き方です。〔補足〕
4. **空の値、余分な文字がある。** 前後の空白や、「(金)」のような曜日を取り除きます。空のときは変換しないように、「If」で分けます。〔補足〕
5. **和暦だった。** 元号の付いた文字をそのまま変換できるかどうかは、公式の説明にありません。全角の数字を半角に直してから「テキスト値を日時の値に変換」で西暦に変えた、という投稿があります。パソコンの設定に左右されないようにするなら、数字の部分を取り出し、令和なら 2018 を足して西暦に直してから変換します。〔[投稿](https://note.com/keitafukui/n/n5c72ef17d5e0)・補足〕
6. **パソコンの地域の設定が違う。** 形を指定しないと、Windows の設定に合わせて読まれます。海外の設定のパソコンでは、`01/02/2026` が2月1日になることもあります。形を必ず指定します。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-text-datetime)・補足〕

## 関連するエラー

- [型が合わない、演算子を適用できない]({{ '/errors/type-mismatch/' | relative_url }})
- [テキストを有効な数値に変換できません]({{ '/errors/number-convert/' | relative_url }})
- [ファイルやフォルダーが見つからない]({{ '/errors/file-not-found/' | relative_url }})

## 関連するレシピ

- [「2026年12月25日」のような文字を日付に変える]({{ '/recipes/date-from-text/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})
