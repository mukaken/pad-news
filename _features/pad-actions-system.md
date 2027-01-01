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

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

「試した設定」と「結果」は、2026年12月25日に、バージョン 2612（11.2612.152.0）で実際に動かした記録です。主な設定だけを書いています。書いてある設定で動いたことを示すもので、ほかの選択肢は、ほとんど試していません。値は試験用で、文字の値には、ファイルから変数に読み込んで渡したものもあります。この記録がないアクションは、確認が済んでいないだけで、動かないという意味ではありません。

## システム（System）

- **アプリケーションの実行**（Run application）：アプリを起動します。文書のパスを渡せば、関連付けられたアプリで開きます。読み込みや終了まで待つ設定があり、ウィンドウの番号（ハンドル）も受け取れます。
  <span class="tested"><b>試した設定：</b>画像ファイル（.png）のパス、すぐに続行（既定）</span>
  <span class="tested"><b>結果：</b>関連付けられた「フォト」で開いた。返ったプロセスの ID は、画面に出ている「フォト」の ID とは違っていた。</span>
  {% include shot.html file="features/system/03-run-application.webp" alt="「アプリケーションの実行」の設定画面" w="618" h="506" %}
- **プロセスを終了する**（Terminate process）：動いているプロセスをすぐに終わらせます。名前で指定すると、同じ名前のプロセスが全部終わるので注意してください。
  {% include shot.html file="features/system/04-terminate-process.webp" alt="「プロセスを終了する」の設定画面" w="618" h="418" %}
- **プロセスが次の場合**（If process）：プロセスが動いているかどうかで処理を分けます。
  <span class="tested"><b>試した設定：</b>実行されている（既定）、動いているプロセス（一覧から選択）</span>
  <span class="tested"><b>結果：</b>条件に合い、中のアクションが動いた。</span>
  {% include shot.html file="features/system/01-if-process.webp" alt="「プロセスが次の場合」の設定画面" w="618" h="418" %}
- **プロセスを待機する**（Wait for process）：プロセスが始まるか終わるまで待ちます。
  <span class="tested"><b>試した設定：</b>開始（既定）、動いているプロセス（一覧から選択）</span>
  <span class="tested"><b>結果：</b>すでに動いているので、待たずに次へ進んだ。</span>
  {% include shot.html file="features/system/02-wait-for-process.webp" alt="「プロセスを待機する」の設定画面" w="618" h="418" %}
- **Ping**：ネットワーク上のコンピューターに届くかを確かめ、往復の時間を返します。
  <span class="tested"><b>試した設定：</b>自分の PC の名前、タイムアウト 5000（既定）</span>
  <span class="tested"><b>結果：</b>`Success` と、往復の時間 0 が返った。</span>
  {% include shot.html file="features/system/05-ping.webp" alt="「Ping」の設定画面" w="618" h="418" %}
- **Windows の環境変数を設定する**（Set Windows environment variable）：ユーザーかシステムの環境変数に値を入れます。
  {% include shot.html file="features/system/06-set-windows-environment-variable.webp" alt="「Windows の環境変数を設定する」の設定画面" w="618" h="418" %}
- **Windows 環境変数を取得**（Get Windows environment variable）：環境変数の値を読み取ります。
  <span class="tested"><b>試した設定：</b>COMPUTERNAME（一覧から選択）</span>
  <span class="tested"><b>結果：</b>PC の名前がテキストで返った。</span>
  {% include shot.html file="features/system/07-get-windows-environment-variable.webp" alt="「Windows 環境変数を取得」の設定画面" w="618" h="418" %}
- **Windows の環境変数を削除する**（Delete Windows environment variable）：環境変数を消します。
  {% include shot.html file="features/system/08-delete-windows-environment-variable.webp" alt="「Windows の環境変数を削除する」の設定画面" w="618" h="418" %}

## ワークステーション（Workstation）

- **ドキュメントの印刷**（Print document）：ファイルを既定のプリンターで印刷します。
  {% include shot.html file="features/workstation/01-print-document.webp" alt="「ドキュメントの印刷」の設定画面" w="618" h="418" %}
- **既定のプリンターを取得**（Get default printer）：既定のプリンターの名前を取得します。
  <span class="tested"><b>試した設定：</b>設定なし</span>
  <span class="tested"><b>結果：</b>`Microsoft Print to` で始まるプリンターの名前が、変数 PrinterName に入った。</span>
  {% include shot.html file="features/workstation/02-get-default-printer.webp" alt="「既定のプリンターを取得」の設定画面" w="618" h="418" %}
- **既定のプリンターを設定**（Set default printer）：既定のプリンターを切り替えます。
  {% include shot.html file="features/workstation/03-set-default-printer.webp" alt="「既定のプリンターを設定」の設定画面" w="618" h="418" %}
- **デスクトップを表示**（Show desktop）：すべてのウィンドウを最小化します。元に戻すこともできます。
  <span class="tested"><b>試した設定：</b>すべて最小化（既定）と、すべて復元の2回</span>
  <span class="tested"><b>結果：</b>どちらもエラーなく終わり、復元で PAD の画面が元に戻った。</span>
  {% include shot.html file="features/workstation/04-show-desktop.webp" alt="「デスクトップを表示」の設定画面" w="658" h="314" %}
- **ワークステーションをロック**（Lock workstation）：画面をロックします。
  {% include shot.html file="features/workstation/05-lock-workstation.webp" alt="「ワークステーションをロック」の設定画面" w="618" h="246" %}
- **サウンドの再生**（Play sound）：システムの音か、WAV ファイルを鳴らします。処理の終わりを知らせるのに便利です。
  <span class="tested"><b>試した設定：</b>システム（既定）、アスタリスク（既定）</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。音が鳴ったかは耳で確かめていない。</span>
  {% include shot.html file="features/workstation/06-play-sound.webp" alt="「サウンドの再生」の設定画面" w="618" h="418" %}
- **ごみ箱を空にする**（Empty recycle bin）：ごみ箱の中身をすべて消します。
  {% include shot.html file="features/workstation/07-empty-recycle-bin.webp" alt="「ごみ箱を空にする」の設定画面" w="618" h="246" %}
- **スクリーンショットを取得**（Take screenshot）：すべての画面、プライマリ画面、選んだ画面、手前のウィンドウのどれかを撮り、クリップボードかファイルに保存します。形式は PNG や JPG など8種類です。
  <span class="tested"><b>試した設定：</b>すべての画面（既定）、クリップボード（既定）</span>
  <span class="tested"><b>結果：</b>クリップボードに入った画像を、「Word 文書に画像を挿入する」でそのまま使えた。</span>
  {% include shot.html file="features/workstation/08-take-screenshot.webp" alt="「スクリーンショットを取得」の設定画面" w="618" h="418" %}
- **スクリーンセーバーの制御**（Control screen saver）：スクリーンセーバーを有効、無効、開始、停止にします。
  {% include shot.html file="features/workstation/09-control-screen-saver.webp" alt="「スクリーンセーバーの制御」の設定画面" w="658" h="314" %}
- **画面の解像度を取得**（Get screen resolution）：モニターの幅、高さ、色数、周波数を取得します。
  <span class="tested"><b>試した設定：</b>モニター番号 `1`</span>
  <span class="tested"><b>結果：</b>幅 1470、高さ 923、色数 32、周波数 32 が返った。モニター番号には既定値がない。</span>
  {% include shot.html file="features/workstation/10-get-screen-resolution.webp" alt="「画面の解像度を取得」の設定画面" w="618" h="418" %}
- **画面の解像度を設定**（Set screen resolution）：モニターの解像度を変えます。リモートデスクトップで動く無人実行など、リモートのセッションでは効きません。クラウドフローから動かすときは、その PC の画面に直接つないだ状態（コンソール セッション）にしておく必要があります。
  {% include shot.html file="features/workstation/11-set-screen-resolution.webp" alt="「画面の解像度を設定」の設定画面" w="618" h="472" %}
- **ユーザーをログオフ**（Log off user）：今のユーザーをサインアウトさせます。フローもそこで終わります。
  {% include shot.html file="features/workstation/13-log-off-user.webp" alt="「ユーザーをログオフ」の設定画面" w="618" h="418" %}
- **コンピューターのシャットダウン**（Shutdown computer）：シャットダウン、再起動、スリープ、休止のどれかを行います。フローもそこで終わります。確認の画面が出るのはフローデザイナーから動かしたときだけで、コンソールやクラウドフローからの実行では確認なしで進みます。「ユーザーをログオフ」も同じです。
  {% include shot.html file="features/workstation/12-shutdown-computer.webp" alt="「コンピューターのシャットダウン」の設定画面" w="618" h="418" %}

## Windows サービス（Windows services）

指定するのはサービス名だけです。止めてよいサービスかどうかを、必ず確かめてから使ってください。

- **サービスが次の場合**（If service）：実行中、停止中、一時停止中、インストール済みかどうかで処理を分けます。
  <span class="tested"><b>試した設定：</b>実行中（既定）、サービスは Application Information</span>
  <span class="tested"><b>結果：</b>条件に合い、中のアクションが動いた。</span>
  {% include shot.html file="features/windows-services/01-if-service.webp" alt="「サービスが次の場合」の設定画面" w="582" h="393" %}
- **サービスを待機**（Wait for service）：サービスが開始、停止、一時停止するまで待ちます。
  <span class="tested"><b>試した設定：</b>開始（既定）、サービスは Application Information</span>
  <span class="tested"><b>結果：</b>すでに動いているサービスなので、待たずに次へ進んだ。</span>
  {% include shot.html file="features/windows-services/02-wait-for-service.webp" alt="「サービスを待機」の設定画面" w="582" h="393" %}
- **サービスを開始**（Start service）：止まっているサービスを始めます。
  {% include shot.html file="features/windows-services/03-start-service.webp" alt="「サービスを開始」の設定画面" w="582" h="393" %}
- **サービスを停止**（Stop service）：動いているサービスを止めます。
  {% include shot.html file="features/windows-services/04-stop-service.webp" alt="「サービスを停止」の設定画面" w="582" h="393" %}
- **サービスを一時停止**（Pause service）：動いているサービスを一時停止します。
  {% include shot.html file="features/windows-services/05-pause-service.webp" alt="「サービスを一時停止」の設定画面" w="582" h="393" %}
- **サービスを再開**（Resume service）：一時停止したサービスを再開します。
  {% include shot.html file="features/windows-services/06-resume-service.webp" alt="「サービスを再開」の設定画面" w="582" h="393" %}

## 関連するレシピ

- [アプリを起動して、画面が出てから操作する]({{ '/recipes/app-launch-wait/' | relative_url }})

## 関連するエラー

- [アプリケーションを実行できない、ファイルを開けない]({{ '/errors/run-application-failed/' | relative_url }})
- [ドキュメントを印刷できません]({{ '/errors/print-failed/' | relative_url }})
- [スクリーンショットを取得できませんでした]({{ '/errors/screenshot-failed/' | relative_url }})
