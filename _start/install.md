---
layout: start
title: "PAD入門2　PADを入れて、サインインする"
short: "PADを入れて、サインインする"
date: 2027-01-01 08:01:00 +0900
step: 2
categories: [start]
summary: "もう入っているかを確かめ、入っていなければ Microsoft Store かインストーラーで入れます。最初のサインインと、つまずいたときの見どころもまとめました。"
sources:
  - title: "インストール（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/install"
  - title: "Windows 11 での始め方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-windows-11"
  - title: "前提条件と制限（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/requirements"
---

Windows 11 には、PAD が最初から入っています。まず、入っているかどうかを確かめます。

## もう入っているかを確かめる

1. Windows のスタート ボタンを押します。
2. `Power Automate` と入力します。
3. 「Power Automate」が出てきたら、開いて、下の「サインインする」の説明に進みます。出てこなければ、次の方法で入れます。

## 入っていないときは、どちらかで入れる

| | Microsoft Store 版 | インストーラー版 |
|---|---|---|
| 向いている PC | 自分の PC | 会社で管理している PC |
| 管理者の権限 | いらない | 必要 |
| 更新 | 自動 | 手動（設定すれば自動） |

迷ったら、Microsoft Store 版にします。両方を一緒に入れることはできません。会社の PC では、先に情報システムの担当者に聞いてください。

**Microsoft Store 版**

1. Windows の「Microsoft Store」を開きます。
2. `Power Automate` を探し、発行元が Microsoft のものを選びます。
3. 入れるためのボタンを押し、終わるまで待ちます。

**インストーラー版**

1. [公式のインストールのページ](https://learn.microsoft.com/en-us/power-automate/desktop-flows/install)にある「Download the Power Automate installer」から、ファイルを保存します。
2. 保存した `Setup.Microsoft.PowerAutomate.exe` を開き、画面の案内に沿って進みます。
3. 入れるものを選ぶところでは、この入門で使うのは「デスクトップ用 Power Automate（Power Automate for desktop）」だけです。ほかは選ばなくてもかまいません。
4. 使用条件を読み、同意できたらインストールします。

アプリの名前が「Power Automate」なら Store 版、「Power Automate for desktop」ならインストーラー版です。

## サインインする

1. Power Automate を開きます。
2. 1回目で決めたアカウントのメール アドレスとパスワードで、サインインします。
3. 「コンソール」という画面が開けば、準備は終わりです。

職場または学校アカウントで、データベースの作成を求める画面が出ることがあります。自分で進めてよいか分からないときは、会社の管理者に聞いてください。

## 最初に、案内のツアーを見る

コンソールの「ホーム」に「ツアーを開始する」があります。画面のどこに何があるかを、アプリの中で順番に教えてくれます。途中でやめても、「ヘルプ」からまた始められます。

## うまくいかないとき

- **サインインできない**：[サインインのエラー]({{ '/errors/sign-in-error/' | relative_url }})
- **入れられない、更新できない**：[インストールと更新のエラー]({{ '/errors/install-update-error/' | relative_url }})
- **開かない、通信エラーになる**：[起動しないときの直し方]({{ '/errors/app-communication-error/' | relative_url }})

## もっとくわしく

- [インストール・更新・ブラウザー拡張機能]({{ '/features/pad-features-install/' | relative_url }})：Web の操作で使う拡張機能の入れ方もあります。この入門では使わないので、あとで大丈夫です。
