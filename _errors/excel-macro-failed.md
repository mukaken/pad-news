---
layout: post
title: "マクロを実行できませんでした"
date: 2026-12-25 16:20:00 +0900
group: excel
categories: [errors]
summary: "使えない項目の一覧に入っている、マクロが止められている、名前の書き方が違うなど、「Excel マクロの実行」で止まる原因です。"
messages:
  - "マクロを実行できませんでした。"
sources:
  - title: "マクロを実行できない（teratail の質問と回答、2022年）"
    url: "https://teratail.com/questions/rr5ykkxpan10ty"
  - title: "マクロ名の書き方（teratail の質問と回答、2021年3月）"
    url: "https://teratail.com/questions/327383"
  - title: "PAD でつまずいた点（note・momo_rpa さん、2021年5月）"
    url: "https://note.com/momo_rpa/n/n31a6b4156cae"
---

Excel から手で動かすと動くマクロが、PAD の「Excel マクロの実行」では動かない、という相談の多いエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- マクロを実行できませんでした。

## 考えられる原因と直し方

1. **ブックが、Excel で使えない項目の一覧に入っている。** Excel の［ファイル］→［オプション］→［アドイン］の下にある「管理」で「使用できないアイテム」を選び、一覧に入っていたら有効に戻します。〔アプリの案内・補足〕
2. **マクロが止められている。** ブックを手で開き、マクロを有効にする帯が出ないかを見ます。ダウンロードしたブックは、Windows がマクロを止めることがあります。〔アプリの案内・補足〕
3. **マクロを読み込まずに起動している。** 「Excel の起動」の「詳細」で、「新しい Excel プロセスの配下に入れ子にする」と「アドインとマクロの読み込み」をオンにしたら動いた、という回答があります。〔[投稿](https://teratail.com/questions/rr5ykkxpan10ty)〕
4. **名前の書き方が違う。** 回答では、個人用マクロ ブックのマクロは `PERSONAL.XLSB!プロシージャ名` と書き、引数は `;` で区切ると説明されています。〔[投稿](https://teratail.com/questions/rr5ykkxpan10ty)〕
   - `送信()` のように、かっこまで付けて動いたという報告もあります。〔[投稿](https://teratail.com/questions/327383)〕
5. **マクロが途中で画面を出している。** メッセージ ボックスや入力の画面が出ると、閉じるまでマクロが終わらず、フローも先へ進みません。PAD から動かすときは、画面を出さない作りに変えます。〔アプリの案内・[投稿](https://note.com/momo_rpa/n/n31a6b4156cae)〕
6. **シートが保護されている。** マクロが書き込むシートの保護を確かめます。〔アプリの案内〕

## 切り分けのしかた

1行だけセルに文字を書く小さなマクロを作り、それを PAD から動かします。動けば、設定ではなく元のマクロの中身が原因です。〔補足〕

## 関連するエラー

- [Excel を起動できませんでした]({{ '/errors/excel-launch-failed/' | relative_url }})
- [Excel の読み書きに失敗する]({{ '/errors/excel-busy/' | relative_url }})
- [VBScript を実行できない]({{ '/errors/vbscript-failed/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　スクリプト]({{ '/features/pad-actions-scripting/' | relative_url }})
