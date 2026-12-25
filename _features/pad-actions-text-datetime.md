---
layout: post
title: "PADのアクション一覧　テキストと日時"
date: 2026-12-24 11:52:00 +0900
group: actions
categories: [features]
summary: "文字の切り出し、置き換え、分割、形式の変換と、日付の計算をするアクション22個を紹介します。"
sources:
  - title: "テキストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "日時のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
---

データを整えるときに欠かせないグループです。正規表現は .NET の書き方に従います。文字の位置は 0 から数えます。

## 文字を取り出す・探す（Text）

- **サブテキストの取得**（Get subtext）：位置と長さを指定して、文字の一部を取り出します。
- **テキストを切り抜く**（Crop text）：目印の文字の前、後ろ、2つの目印の間を取り出します。
- **テキストの解析**（Parse text）：文字や正規表現に合う場所を探し、位置と一致した文字を返します。見つからないと位置は -1 になります。
- **エンティティをテキストで認識する**（Recognize entities in text）：日付、金額、メールアドレス、URL などから種類を選び、文章の中から見つけて表にします。対応している言語は14ですが、種類によっては使えない言語があります。

## 文字を整える・変える

- **テキストを整える**（Trim text）：前後の余分な空白を取り除きます。
- **テキストをパディング**（Pad text）：決めた長さになるまで文字を足します。「1」を「001」にするようなときに使います。
- **テキストを置換する**（Replace text）：見つかった文字をすべて置き換えます。正規表現も使えます。
- **テキストの文字の大きさを変更**（Change text case）：大文字、小文字、単語の先頭だけ大文字、文の先頭だけ大文字に変えます。
- **テキストを反転**（Reverse text）：文字の並びを逆にします。
- **テキストに行を追加**（Append line to text）：文字の最後に新しい行を足します。
- **テキストの結合**（Join text）：リストの項目を、区切り文字でつないで1つの文字にします。
- **テキストの分割**（Split text）：区切り文字や正規表現で分けて、リストにします。
- **正規表現のエスケープ テキスト**（Escape text for regular expression）：正規表現で特別な意味を持つ記号を、ただの文字として扱えるようにします。
- **ランダム テキストの作成**（Create random text）：大文字、小文字、数字、記号を組み合わせた文字を作ります。仮のパスワード作りなどに使えます。
- **HTML コンテンツを作成**（Create HTML content）：書式や画像、表の入った HTML を画面で作ります。メールの本文に使うのが主な目的です。

## 数値・日時との変換

- **テキストを数値に変換**（Convert text to number）：数字の文字を、計算できる数値に変えます。
- **数値をテキストに変換**（Convert number to text）：小数点以下の桁数や3桁区切りを決めて、数値を文字に変えます。
- **テキスト値を日時の値に変換**（Convert text to datetime）：文字を日時に変えます。`yyyyMMdd` のように元の形を指定できます。
- **日時の値をテキスト値に変換**（Convert datetime to text）：日時を好きな形の文字に変えます。ファイル名に日付を付けるときの定番です。

## 日時（Date time）

- **現在の日時を取得**（Get current date and time）：今の日時か、今日の日付だけを取得します。タイムゾーンも選べます。
- **加算する日時**（Add to datetime）：日時に秒、分、時間、日、月、年を足します。マイナスの数で引き算になります。
- **日付の減算**（Subtract dates）：2つの日時の差を、日、時間、分、秒で求めます。
