---
layout: post
title: "PADのアクション一覧　Active Directory・AWS・Azure"
date: 2026-12-24 11:56:00 +0900
group: actions
categories: [features]
summary: "社内のユーザー管理と、AWS・Azure の仮想マシンやディスクを操作する、管理者向けのアクション50個を紹介します。"
sources:
  - title: "Active Directoryのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/activedirectory"
  - title: "AWSのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/aws"
  - title: "Azureのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/azure"
---

情報システム部門の仕事を自動化するグループです。どれも最初に接続かセッションを作り、最後に閉じます。

## Active Directory

グループとユーザーの作成には、管理者としての実行が必要です。

- **サーバーに接続**（Connect to server）：LDAP のパスを指定してサーバーにつなぎます。
- **接続を閉じる**（Close connection）：接続を閉じます。
- **グループの作成**（Create group）：グループを作ります。
- **グループ情報の取得**（Get group info）：グループの情報を取得します。
- **グループ メンバーの取得**（Get group members）：グループに入っているメンバーの一覧を取得します。
- **グループの変更**（Modify group）：グループの名前の変更、削除、ユーザーの追加と削除をします。
- **オブジェクトの作成**（Create object）：コンピューターか組織単位（OU）を作ります。
- **オブジェクトを削除**（Delete object）：オブジェクトを消します。
- **オブジェクトを移動**（Move object）：オブジェクトを別の場所に移します。
- **オブジェクトを名前変更**（Rename object）：オブジェクトの名前を変えます。
- **ユーザーを作成**（Create user）：ユーザーを作ります。
- **ユーザー情報を取得**（Get user info）：ユーザーの情報を取得します。
- **ユーザーを変更**（Modify user）：有効と無効の切り替え、名前の変更、削除、パスワードのリセットをします。
- **ユーザーをロック解除**（Unlock user）：ロックされたユーザーを解除します。
- **ユーザー情報を更新**（Update user info）：氏名、役職、会社、電話番号などの情報を書き換えます。

## AWS

EC2 の仮想マシンと EBS のディスクを操作します。AWS の契約と、アクセスキーか資格情報ファイルが必要です。

- **EC2 セッションを作成します**（Create EC2 session）：AWS につなぎます。
- **EC2 セッションを終了します**（End EC2 session）：セッションを終えます。
- **EC2 インスタンスを開始します**（Start EC2 instance）：インスタンスを起動します。
- **EC2 インスタンスを停止します**（Stop EC2 instance）：インスタンスを止めます。強制停止と休止も選べます。
- **EC2 インスタンスを再起動します**（Reboot EC2 instance）：インスタンスを再起動します。
- **使用可能な EC2 インスタンスを取得します**（Get available EC2 instances）：インスタンスの基本の情報を一覧で取得します。
- **インスタンスを記述します**（Describe instances）：インスタンスのくわしい情報を取得します。
- **スナップショットを作成します**（Create snapshot）：ボリュームのスナップショットを作ります。
- **スナップショットを記述します**（Describe snapshots）：スナップショットの一覧と情報を取得します。
- **スナップショットを削除します**（Delete snapshot）：スナップショットを消します。
- **ボリュームを作成します**（Create volume）：ボリュームを新しく、またはスナップショットから作ります。
- **ボリュームをアタッチします**（Attach volume）：ボリュームをインスタンスにつなぎます。
- **ボリュームをデタッチします**（Detach volume）：ボリュームをインスタンスから外します。
- **ボリュームを記述します**（Describe volumes）：ボリュームの一覧と情報を取得します。
- **ボリュームを削除します**（Delete volume）：ボリュームを消します。

## Azure

Azure の契約と、Microsoft Entra ID に登録したアプリの ID とシークレットが必要です。

- **セッションを作成します**（Create session）：Azure につなぎます。
- **セッションを終了します**（End session）：セッションを終えます。
- **サブスクリプションを取得します**（Get subscriptions）：使えるサブスクリプションの一覧を取得します。
- **リソース グループを取得します**（Get resource groups）：リソースグループの一覧を取得します。
- **リソース グループを作成します**（Create resource group）：リソースグループを作ります。
- **リソース グループを削除します**（Delete resource group）：リソースグループを、中のリソースごと消します。
- **仮想マシンを取得します**（Get virtual machines）：仮想マシンの基本の情報を取得します。
- **仮想マシンを記述します**（Describe virtual machine）：仮想マシンのくわしい情報を取得します。
- **仮想マシンを起動します**（Start virtual machine）：仮想マシンを起動します。
- **仮想マシンを停止します**（Stop virtual machine）：仮想マシンを止め、CPU やメモリの割り当ても解放します。
- **仮想マシンをシャットダウンします**（Shut down virtual machine）：仮想マシンの OS だけを終わらせます。割り当てを解放するには「仮想マシンを停止します」を使います。
- **仮想マシンを再起動します**（Restart virtual machine）：仮想マシンを再起動します。
- **ディスクを取得します**（Get disks）：マネージドディスクの一覧を取得します。
- **マネージド ディスクを作成します**（Create managed disk）：ディスクを新しく、またはスナップショットやストレージから作ります。
- **ディスクをアタッチします**（Attach disk）：ディスクを仮想マシンにつなぎます。
- **ディスクをデタッチします**（Detach disk）：ディスクを仮想マシンから外します。
- **ディスクを削除します**（Delete disk）：ディスクを消します。仮想マシンにつながっていると失敗します。
- **スナップショットを取得します**（Get snapshots）：スナップショットの一覧を取得します。
- **スナップショットを作成します**（Create snapshot）：ディスクのスナップショットを作ります。
- **スナップショットを削除します**（Delete snapshot）：スナップショットを消します。
