---
layout: post
title: "PADのアクション一覧　システム・ワークステーション・Windowsサービス"
date: 2026-12-24 11:43:00 +0900
group: actions
categories: [features]
summary: "アプリの起動、プロセス、環境変数、印刷、スクリーンショット、画面の解像度、Windows サービスを扱うアクション27個です。"
sources:
  - title: "システムのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/system"
  - title: "ワークステーションのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/workstation"
  - title: "Windows サービスのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/services"
---

Windows そのものを操作するアクションです。サービスの操作や、管理者権限が必要なアプリの起動では、Power Automate も管理者として実行しておきます。

## システム（System）

- **アプリケーションの実行**（Run application）：アプリを起動します。文書のパスを渡せば、関連付けられたアプリで開きます。読み込みや終了まで待つ設定があり、ウィンドウの番号（ハンドル）も受け取れます。
- **プロセスを終了する**（Terminate process）：動いているプロセスをすぐに終わらせます。名前で指定すると、同じ名前のプロセスが全部終わるので注意してください。
- **プロセスが次の場合**（If process）：プロセスが動いているかどうかで処理を分けます。
- **プロセスを待機する**（Wait for process）：プロセスが始まるか終わるまで待ちます。
- **Ping**：ネットワーク上のコンピューターに届くかを確かめ、往復の時間を返します。
- **Windows の環境変数を設定する**（Set Windows environment variable）：ユーザーかシステムの環境変数に値を入れます。
- **Windows 環境変数を取得**（Get Windows environment variable）：環境変数の値を読み取ります。
- **Windows の環境変数を削除する**（Delete Windows environment variable）：環境変数を消します。

## ワークステーション（Workstation）

- **ドキュメントの印刷**（Print document）：ファイルを既定のプリンターで印刷します。
- **既定のプリンターを取得**（Get default printer）：既定のプリンターの名前を取得します。
- **既定のプリンターを設定**（Set default printer）：既定のプリンターを切り替えます。
- **デスクトップを表示**（Show desktop）：すべてのウィンドウを最小化します。元に戻すこともできます。
- **ワークステーションをロック**（Lock workstation）：画面をロックします。
- **サウンドの再生**（Play sound）：システムの音か、WAV ファイルを鳴らします。処理の終わりを知らせるのに便利です。
- **ごみ箱を空にする**（Empty recycle bin）：ごみ箱の中身をすべて消します。
- **スクリーンショットを取得**（Take screenshot）：すべての画面、プライマリ画面、選んだ画面、手前のウィンドウのどれかを撮り、クリップボードかファイルに保存します。形式は PNG や JPG など8種類です。
- **スクリーンセーバーの制御**（Control screen saver）：スクリーンセーバーを有効、無効、開始、停止にします。
- **画面の解像度を取得**（Get screen resolution）：モニターの幅、高さ、色数、周波数を取得します。
- **画面の解像度を設定**（Set screen resolution）：モニターの解像度を変えます。リモートデスクトップで動く無人実行では効きません。
- **ユーザーをログオフ**（Log off user）：今のユーザーをサインアウトさせます。フローもそこで終わります。
- **コンピューターのシャットダウン**（Shutdown computer）：シャットダウン、再起動、スリープ、休止のどれかを行います。フローもそこで終わります。

## Windows サービス（Windows services）

指定するのはサービス名だけです。止めてよいサービスかどうかを、必ず確かめてから使ってください。

- **サービスが次の場合**（If service）：実行中、停止中、一時停止中、インストール済みかどうかで処理を分けます。
- **サービスを待機**（Wait for service）：サービスが開始、停止、一時停止するまで待ちます。
- **サービスを開始**（Start service）：止まっているサービスを始めます。
- **サービスを停止**（Stop service）：動いているサービスを止めます。
- **サービスを一時停止**（Pause service）：動いているサービスを一時停止します。
- **サービスを再開**（Resume service）：一時停止したサービスを再開します。
