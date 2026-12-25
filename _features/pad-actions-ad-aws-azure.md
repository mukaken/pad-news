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

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

## Active Directory

グループとユーザーの作成には、管理者としての実行が必要です。

- **サーバーに接続**（Connect to server）：LDAP のパスを指定してサーバーにつなぎます。
  {% include shot.html file="features/active-directory/01-connect-to-server.webp" alt="「サーバーに接続」の設定画面" w="582" h="393" %}
- **接続を閉じる**（Close connection）：接続を閉じます。
  {% include shot.html file="features/active-directory/02-close-connection.webp" alt="「接続を閉じる」の設定画面" w="620" h="295" %}
- **グループの作成**（Create group）：グループを作ります。
  {% include shot.html file="features/active-directory-group/01-create-group.webp" alt="「グループの作成」の設定画面" w="582" h="487" %}
- **グループ情報の取得**（Get group info）：グループの情報を取得します。
  {% include shot.html file="features/active-directory-group/02-get-group-info.webp" alt="「グループ情報の取得」の設定画面" w="582" h="393" %}
- **グループ メンバーの取得**（Get group members）：グループに入っているメンバーの一覧を取得します。
  {% include shot.html file="features/active-directory-group/03-get-group-members.webp" alt="「グループ メンバーの取得」の設定画面" w="582" h="393" %}
- **グループの変更**（Modify group）：グループの名前の変更、削除、ユーザーの追加と削除をします。
  {% include shot.html file="features/active-directory-group/04-modify-group.webp" alt="「グループの変更」の設定画面" w="582" h="393" %}
- **オブジェクトの作成**（Create object）：コンピューターか組織単位（OU）を作ります。
  {% include shot.html file="features/active-directory-object/01-create-object.webp" alt="「オブジェクトの作成」の設定画面" w="582" h="393" %}
- **オブジェクトを削除**（Delete object）：オブジェクトを消します。
  {% include shot.html file="features/active-directory-object/02-delete-object.webp" alt="「オブジェクトを削除」の設定画面" w="582" h="393" %}
- **オブジェクトを移動**（Move object）：オブジェクトを別の場所に移します。
  {% include shot.html file="features/active-directory-object/03-move-object.webp" alt="「オブジェクトを移動」の設定画面" w="582" h="393" %}
- **オブジェクトを名前変更**（Rename object）：オブジェクトの名前を変えます。
  {% include shot.html file="features/active-directory-object/04-rename-object.webp" alt="「オブジェクトを名前変更」の設定画面" w="582" h="393" %}
- **ユーザーを作成**（Create user）：ユーザーを作ります。
  {% include shot.html file="features/active-directory-user/01-create-user.webp" alt="「ユーザーを作成」の設定画面" w="582" h="629" %}
- **ユーザー情報を取得**（Get user info）：ユーザーの情報を取得します。
  {% include shot.html file="features/active-directory-user/02-get-user-info.webp" alt="「ユーザー情報を取得」の設定画面" w="582" h="393" %}
- **ユーザーを変更**（Modify user）：有効と無効の切り替え、名前の変更、削除、パスワードのリセットをします。
  {% include shot.html file="features/active-directory-user/03-modify-user.webp" alt="「ユーザーを変更」の設定画面" w="582" h="393" %}
- **ユーザーをロック解除**（Unlock user）：ロックされたユーザーを解除します。
  {% include shot.html file="features/active-directory-user/04-unlock-user.webp" alt="「ユーザーをロック解除」の設定画面" w="582" h="393" %}
- **ユーザー情報を更新**（Update user info）：氏名、役職、会社、電話番号などの情報を書き換えます。
  {% include shot.html file="features/active-directory-user/05-update-user-info.webp" alt="「ユーザー情報を更新」の設定画面" w="582" h="821" %}

## AWS

EC2 の仮想マシンと EBS のディスクを操作します。AWS の契約と、アクセスキーか資格情報ファイルが必要です。

- **EC2 セッションを作成します**（Create EC2 session）：AWS につなぎます。
  {% include shot.html file="features/aws-ec2/01-create-ec2-session.webp" alt="「EC2 セッションを作成します」の設定画面" w="582" h="393" %}
- **EC2 セッションを終了します**（End EC2 session）：セッションを終えます。
  {% include shot.html file="features/aws-ec2/02-end-ec2-session.webp" alt="「EC2 セッションを終了します」の設定画面" w="620" h="295" %}
- **EC2 インスタンスを開始します**（Start EC2 instance）：インスタンスを起動します。
  {% include shot.html file="features/aws-ec2-instances/01-start-ec2-instance.webp" alt="「EC2 インスタンスを開始します」の設定画面" w="582" h="393" %}
- **EC2 インスタンスを停止します**（Stop EC2 instance）：インスタンスを止めます。強制停止と休止も選べます。強制停止では、まだ書き込まれていないデータを保存する間がありません。休止は、インスタンスを作るときに有効にしておいた場合だけ使え、うまくいかないと普通に止まります。
  {% include shot.html file="features/aws-ec2-instances/02-stop-ec2-instance.webp" alt="「EC2 インスタンスを停止します」の設定画面" w="582" h="429" %}
- **EC2 インスタンスを再起動します**（Reboot EC2 instance）：インスタンスを再起動します。
  {% include shot.html file="features/aws-ec2-instances/03-reboot-ec2-instance.webp" alt="「EC2 インスタンスを再起動します」の設定画面" w="582" h="393" %}
- **使用可能な EC2 インスタンスを取得します**（Get available EC2 instances）：インスタンスの基本の情報を一覧で取得します。
  {% include shot.html file="features/aws-ec2-instances/04-get-available-ec2-instances.webp" alt="「使用可能な EC2 インスタンスを取得します」の設定画面" w="582" h="393" %}
- **インスタンスを記述します**（Describe instances）：インスタンスのくわしい情報を取得します。
  {% include shot.html file="features/aws-ec2-instances/05-describe-instances.webp" alt="「インスタンスを記述します」の設定画面" w="582" h="429" %}
- **スナップショットを作成します**（Create snapshot）：ボリュームのスナップショットを作ります。
  {% include shot.html file="features/aws-ec2-snapshots/01-create-snapshot.webp" alt="「スナップショットを作成します」の設定画面" w="582" h="476" %}
- **スナップショットを記述します**（Describe snapshots）：スナップショットの一覧と情報を取得します。
  {% include shot.html file="features/aws-ec2-snapshots/02-describe-snapshots.webp" alt="「スナップショットを記述します」の設定画面" w="582" h="393" %}
- **スナップショットを削除します**（Delete snapshot）：スナップショットを消します。
  {% include shot.html file="features/aws-ec2-snapshots/03-delete-snapshot.webp" alt="「スナップショットを削除します」の設定画面" w="582" h="393" %}
- **ボリュームを作成します**（Create volume）：ボリュームを新しく、またはスナップショットから作ります。
  {% include shot.html file="features/aws-ec2-volumes/01-create-volume.webp" alt="「ボリュームを作成します」の設定画面" w="582" h="617" %}
- **ボリュームをアタッチします**（Attach volume）：ボリュームをインスタンスにつなぎます。
  {% include shot.html file="features/aws-ec2-volumes/02-attach-volume.webp" alt="「ボリュームをアタッチします」の設定画面" w="582" h="393" %}
- **ボリュームをデタッチします**（Detach volume）：ボリュームをインスタンスから外します。
  {% include shot.html file="features/aws-ec2-volumes/03-detach-volume.webp" alt="「ボリュームをデタッチします」の設定画面" w="582" h="440" %}
- **ボリュームを記述します**（Describe volumes）：ボリュームの一覧と情報を取得します。
  {% include shot.html file="features/aws-ec2-volumes/04-describe-volumes.webp" alt="「ボリュームを記述します」の設定画面" w="582" h="393" %}
- **ボリュームを削除します**（Delete volume）：ボリュームを消します。
  {% include shot.html file="features/aws-ec2-volumes/05-delete-volume.webp" alt="「ボリュームを削除します」の設定画面" w="582" h="393" %}

## Azure

Azure の契約と、Microsoft Entra ID に登録したアプリの ID とシークレット、テナント ID が必要です。サブスクリプション ID を入れないと、既定のサブスクリプションが使われます。

- **セッションを作成します**（Create session）：Azure につなぎます。
  {% include shot.html file="features/azure/01-create-session.webp" alt="「セッションを作成します」の設定画面" w="582" h="429" %}
- **セッションを終了します**（End session）：セッションを終えます。
  {% include shot.html file="features/azure/03-end-session.webp" alt="「セッションを終了します」の設定画面" w="620" h="295" %}
- **サブスクリプションを取得します**（Get subscriptions）：使えるサブスクリプションの一覧を取得します。
  {% include shot.html file="features/azure/02-get-subscriptions.webp" alt="「サブスクリプションを取得します」の設定画面" w="582" h="393" %}
- **リソース グループを取得します**（Get resource groups）：リソースグループの一覧を取得します。
  {% include shot.html file="features/azure-resource-groups/01-get-resource-groups.webp" alt="「リソース グループを取得します」の設定画面" w="582" h="393" %}
- **リソース グループを作成します**（Create resource group）：リソースグループを作ります。
  {% include shot.html file="features/azure-resource-groups/02-create-resource-group.webp" alt="「リソース グループを作成します」の設定画面" w="582" h="393" %}
- **リソース グループを削除します**（Delete resource group）：リソースグループを、中のリソースごと消します。
  {% include shot.html file="features/azure-resource-groups/03-delete-resource-group.webp" alt="「リソース グループを削除します」の設定画面" w="582" h="393" %}
- **仮想マシンを取得します**（Get virtual machines）：仮想マシンの基本の情報を取得します。
  {% include shot.html file="features/azure-virtual-machines/01-get-virtual-machines.webp" alt="「仮想マシンを取得します」の設定画面" w="582" h="393" %}
- **仮想マシンを記述します**（Describe virtual machine）：仮想マシンのくわしい情報を取得します。
  {% include shot.html file="features/azure-virtual-machines/02-describe-virtual-machine.webp" alt="「仮想マシンを記述します」の設定画面" w="582" h="393" %}
- **仮想マシンを起動します**（Start virtual machine）：仮想マシンを起動します。
  {% include shot.html file="features/azure-virtual-machines/03-start-virtual-machine.webp" alt="「仮想マシンを起動します」の設定画面" w="582" h="393" %}
- **仮想マシンを停止します**（Stop virtual machine）：仮想マシンを止め、CPU やメモリの割り当ても解放します。
  {% include shot.html file="features/azure-virtual-machines/04-stop-virtual-machine.webp" alt="「仮想マシンを停止します」の設定画面" w="582" h="393" %}
- **仮想マシンをシャットダウンします**（Shut down virtual machine）：仮想マシンの OS だけを終わらせます。割り当てを解放するには「仮想マシンを停止します」を使います。
  {% include shot.html file="features/azure-virtual-machines/05-shut-down-virtual-machine.webp" alt="「仮想マシンをシャットダウンします」の設定画面" w="582" h="393" %}
- **仮想マシンを再起動します**（Restart virtual machine）：仮想マシンを再起動します。
  {% include shot.html file="features/azure-virtual-machines/06-restart-virtual-machine.webp" alt="「仮想マシンを再起動します」の設定画面" w="582" h="393" %}
- **ディスクを取得します**（Get disks）：マネージドディスクの一覧を取得します。
  {% include shot.html file="features/azure-virtual-machines-disks/01-get-disks.webp" alt="「ディスクを取得します」の設定画面" w="582" h="393" %}
- **マネージド ディスクを作成します**（Create managed disk）：ディスクを新しく、またはスナップショットやストレージから作ります。
  {% include shot.html file="features/azure-virtual-machines-disks/04-create-managed-disk.webp" alt="「マネージド ディスクを作成します」の設定画面" w="582" h="664" %}
- **ディスクをアタッチします**（Attach disk）：ディスクを仮想マシンにつなぎます。
  {% include shot.html file="features/azure-virtual-machines-disks/02-attach-disk.webp" alt="「ディスクをアタッチします」の設定画面" w="582" h="487" %}
- **ディスクをデタッチします**（Detach disk）：ディスクを仮想マシンから外します。
  {% include shot.html file="features/azure-virtual-machines-disks/03-detach-disk.webp" alt="「ディスクをデタッチします」の設定画面" w="582" h="393" %}
- **ディスクを削除します**（Delete disk）：ディスクを消します。仮想マシンにつながっていると失敗します。
  {% include shot.html file="features/azure-virtual-machines-disks/05-delete-disk.webp" alt="「ディスクを削除します」の設定画面" w="582" h="393" %}
- **スナップショットを取得します**（Get snapshots）：スナップショットの一覧を取得します。
  {% include shot.html file="features/azure-virtual-machines-snapshots/01-get-snapshots.webp" alt="「スナップショットを取得します」の設定画面" w="582" h="393" %}
- **スナップショットを作成します**（Create snapshot）：ディスクのスナップショットを作ります。
  {% include shot.html file="features/azure-virtual-machines-snapshots/02-create-snapshot.webp" alt="「スナップショットを作成します」の設定画面" w="582" h="570" %}
- **スナップショットを削除します**（Delete snapshot）：スナップショットを消します。
  {% include shot.html file="features/azure-virtual-machines-snapshots/03-delete-snapshot.webp" alt="「スナップショットを削除します」の設定画面" w="582" h="393" %}
