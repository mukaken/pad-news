---
layout: post
title: "JSON の解析エラー"
date: 2026-12-25 16:48:00 +0900
group: data
categories: [errors]
summary: "返事が JSON ではなくエラーの画面だった、自分で組み立てた文字が崩れていた、という2つに分けて調べます。"
messages:
  - "JSON の解析エラー"
  - "カスタム オブジェクトの作成エラー"
  - "カスタム オブジェクトの JSON への変換エラー"
sources:
  - title: "JSON の null の扱い（Qiita・sys_zero さん、2021年12月）"
    url: "https://qiita.com/sys_zero/items/b866b4d76ec2d34d1d10"
---

「JSON をカスタム オブジェクトに変換」で、渡した文字を JSON として読めなかったときのエラーです。まず、渡している変数の中身を開きます。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- JSON の解析エラー
- カスタム オブジェクトの作成エラー
- カスタム オブジェクトの JSON への変換エラー

## 考えられる原因と直し方

1. **中身が JSON ではない。** `<html>` で始まっていたら、ログインの画面やエラーの画面です。API の呼び出しのほうを直します。空のこともあります。〔補足〕
2. **余分な文が付いている。** 生成 AI の返事では、前後に説明の文や ` ``` ` が付くことがあります。`{` から `}` までを「テキストの解析」で取り出します。〔補足〕
3. **自分で組み立てた文字が崩れている。** 最後の項目のあとの `,`、閉じていない `"`、値の中の `"` や改行を見ます。値を文字でつなぐ代わりに、カスタム オブジェクトを作って「カスタム オブジェクトを JSON に変換」に渡すと、記号の処理を任せられます。〔補足〕
4. **値が `null` だった。** 変換はできても、そのあとの比較や書き込みで止まることがあります。`null` の項目の扱いを調べた投稿があります。空かどうかを「If」で確かめてから使います。〔[投稿](https://qiita.com/sys_zero/items/b866b4d76ec2d34d1d10)・補足〕

## 関連するエラー

- [Web サービスを呼び出すことができませんでした]({{ '/errors/web-service-failed/' | relative_url }})
- [列またはプロパティが見つかりません]({{ '/errors/column-not-found/' | relative_url }})
- [式は list、datatable、または datarow である必要があります]({{ '/errors/foreach-type/' | relative_url }})

## 関連するレシピ

- [Web API を呼び出して JSON から値を取り出す]({{ '/recipes/web-api-json/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　ブラウザーと HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})
