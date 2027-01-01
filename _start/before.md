---
layout: start
title: "PAD入門1　始める前に：できることと、使えるPC・アカウント"
short: "始める前に：できることと、使えるPC・アカウント"
date: 2027-01-01 08:00:00 +0900
step: 1
categories: [start]
summary: "Power Automate for desktop で何ができるのか、無料でどこまで使えるのか、自分のPCとアカウントで使えるのかを、始める前に確かめます。"
sources:
  - title: "Windows 11 での始め方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-windows-11"
  - title: "前提条件と制限（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/requirements"
  - title: "Microsoft アカウントでの始め方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-msa"
  - title: "職場または学校アカウントでの始め方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-freeorg"
---

Power Automate for desktop（PAD）は、いつも手でしている PC の操作を、代わりにやってくれる Windows のアプリです。やることを順番に並べておくと、ボタン1つで最後まで動きます。プログラムを書いたことがなくても始められます。

## 先に覚える言葉は3つ

- **フロー**：やることを順番に並べたものです。料理の手順書のように、上から1つずつ進みます。
- **アクション**：手順の1つ1つです。「Excel を起動する」「メッセージを表示する」のような部品が、400個以上用意されています。
- **変数**：途中で出てきた値を入れておく、名前の付いた箱です。4回目で使います。

## できること

- Excel を開いて、読み取る、書き込む
- ファイルやフォルダーを探す、コピーする、名前を変える
- Web ページに入力する、表を取り出す
- いつも使っているアプリのボタンを押す、文字を入れる
- PDF やメールを扱う

## 向いている作業と、向いていない作業

最初の1本は、向いている作業から選ぶとうまくいきます。この表は、このサイトの考えです。

| | 作業の例 |
|---|---|
| **向いている** | 毎週同じ手順でしている、手順を紙に書ける、間違えてもやり直せる |
| **向いていない** | 毎回見て判断する、画面や手順がよく変わる、送信や支払いのように取り消せない |

## 無料でどこまで使えるか

個人の Microsoft アカウントでも、職場または学校アカウントでも、追加の料金なしで使えます。フローを作ることも、自分の PC で動かすこともできます。この入門は、無料の範囲だけで進められます。6回目だけは、PC に Excel も必要です。

次のことには、Power Automate Premium のプランが必要です。

- 決まった時刻に動かすなど、クラウドフローから動かすこと
- フローをほかの人と共有すること
- だれもサインインしていない PC で動かすこと（さらに別のライセンスも必要です）

## 使える PC

- **OS**：Windows 10 か Windows 11 です。Home でも使えます。Mac 用のアプリはありません。
- **性能**：メモリは最低 2GB、おすすめは 4GB 以上です。ふつうの事務用 PC なら足ります。
- **プロセッサー**：ARM の PC には対応していません。Windows の「設定」→「システム」→「バージョン情報」にある「システムの種類」に「ARM」と出る PC では使えません。
- **インターネット**：つながっている必要があります。

## どのアカウントで始めるか

| アカウント | フローの保存先 | 向いている人 |
|---|---|---|
| 個人の Microsoft アカウント | 自分の OneDrive | 自分の PC で試したい人 |
| 職場または学校アカウント | 会社や学校の環境（Dataverse） | 会社の PC と会社の仕事で使う人 |

職場または学校アカウントでは、会社の側の準備（既定の環境のデータベース）が必要です。会社の PC に入れるときや、会社のデータを扱うときは、先に社内の決まりを確かめてください。

## もっとくわしく

- [全体像・アカウント別の違い・動作環境]({{ '/features/pad-features-overview/' | relative_url }})：ライセンスの種類と、使える機能の比較
