---
layout: post
title: "PADの機能一覧　エラー処理・デバッグ・テスト"
date: 2026-12-24 11:33:00 +0900
group: functions
categories: [features]
summary: "失敗したときの動きの決め方、1つずつ動かして調べる方法、テストケース、フロー チェッカー、トラブルシューティングの道具をまとめました。"
sources:
  - title: "エラーの処理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
  - title: "フローのデバッグ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/debugging-flow"
  - title: "デスクトップフローのテスト（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/test-desktop-flows"
  - title: "フロー チェッカー（静的分析）（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/static-analysis"
  - title: "トラブルシューティング ツール（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/troubleshooter"
  - title: "安全な停止（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/safe-stop"
  - title: "実行環境のトラブルシューティング（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/troubleshoot"
  - title: "Power Automate for desktop 2606 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2606"
  - title: "Power Automate for desktop 2608 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2608"
  - title: "Power Automate for desktop 2602 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2602"
---

## エラー処理

エラーには、設定の間違いで実行できない「設計時のエラー」と、動かしている途中で起きる「実行時のエラー」があります。止まるほどではない問題は「警告」として出ます。

### アクションごとの設定

アクションの「エラー発生時」で決めます。

- **再試行**：回数と間隔を決めてやり直します。
- **フロー実行を続行する**：次のアクションに進む、うまくいくまでアクションをくり返す、ラベルに移る、から選びます。
- **新しいルール**：変数に値を入れる、サブフローを動かす、のどちらかを足せます。
- **詳細**：エラーの種類ごとに、別の対応を決められます。

### まとめて設定

「ブロック エラー発生時」で囲むと、中のアクションにまとめて同じ対応を付けられます。ブロックの最初からやり直す再試行もできます。中のアクションに個別のエラー処理があるときは、そちらが先に働きます。設定すれば、リストの範囲を超えたときのような、アクション以外の誤りも拾えます。

## デバッグ

画像は、バージョン 2612 の画面です。押すと大きく表示できます。

{% include shot.html file="features/screens/debug-menu.webp" alt="「デバッグ」メニュー。実行、次のアクションを実行、ステップ実行モードなどが並ぶ" w="560" h="370" max="560" %}

| 操作 | キー | 動き |
|---|---|---|
| 実行 | F5 | フローを動かします |
| 一時停止 | Ctrl + Pause | 途中で止めます |
| 停止 | Shift + F5 | 完全に止めます |
| 次のアクションを実行 | F10 | 1つずつ動かします |
| ステップ オーバー | F11 | 今のアクションを終えて次で止まります。サブフローはまとめて動かします |
| ステップ アウト | Shift + F11 | 今のサブフローを終えて、呼び出し元の「サブフローの実行」の後で止まります |

ステップ オーバーとステップ アウトは、デザイナーの「デバッグ」メニューで「ステップ実行モード」をオンにすると使えます。

- **ブレークポイント**：行番号の左を押すと赤い印が付き、そこで止まります。下の画像では、7行目に付いています。
- **ここから実行**：途中のアクションから動かします。
- **実行遅延**：アクションの間に入れる待ち時間を決めます。
- **エラー リスト**：デザイナーの下のペインです。エラーと警告の一覧と、くわしい内容を見られます。
- **変数ペイン**：止めた時点の値を確認できます。
- **開発者ツール**：HTTP のやり取りや、診断ログを確認できます。2611 で、ログをリアルタイムに追える画面が加わりました（詳細ログをオンにしている間だけ使えます）。

{% include shot.html file="features/screens/debug-breakpoint.webp" alt="7行目の左に、ブレークポイントの赤い丸が付いた画面" w="923" h="455" %}

{% include shot.html file="features/screens/debug-error-list.webp" alt="「エラー リスト」。エラーと警告が0件の状態" w="923" h="159" %}

## テストケース

{% include plan-line.html plan="paid" %}

フローやサブフローを動かして、結果が期待どおりかを自動で確かめる機能です。直したあとに、前と同じように動くかを調べられます。2.54 以降と、Power Automate Premium のライセンスが必要です。

1. コンソールの「テスト」で、新しいテストケースを作ります。
2. フローをテストするアクションを置きます。
3. 「アサート」で、`%Sum = 25%` のような期待する結果を書きます。
4. 実行すると、成功か失敗かが出ます。

使うアクションは[テストのアクション一覧]({{ '/features/pad-actions-workqueue-log-test/' | relative_url }})にあります。

## フロー チェッカー（静的分析）

{% include plan-line.html plan="paid" text="Premium で使うマネージド環境か、従量課金制の環境で使えます。" %}

フローを動かさずに、問題になりそうな書き方を見つけて警告します。デザイナーの右側にある「フロー チェッカー」のボタンを押すと、見つかった問題と直し方が出ます。公式の説明では、使えるのはマネージド環境だけです。2606 のリリースノートでは、従量課金制の環境でも、プレミアム機能が有効で必要な権限があれば使えるようになったとされています。公式のページで紹介されているルールは次のとおりです。

{% include shot.html file="features/screens/flow-checker.webp" alt="フロー チェッカー。静的分析の 94% に合格し、「未使用の変数」の警告が1件出ている" w="336" h="275" max="336" %}

- **セキュリティ**：パスワードの危ない扱い
- **設計**：サブフローどうしの呼び合い、空の「ブロック エラー発生時」、中身のない If、終わらないループ
- **保守**：40文字を超える変数名、既定値のない入出力変数、25個を超える入出力変数、5段を超える If の重なり、実行されないアクション、いらないサブフロー（空のものや、アクションがおおむね5個より少ないもの）
- **性能**：10個を超える待機、600秒を超える長い待機

見つけられる範囲は、更新で広がることがあります。たとえば 2604 からは、カスタムエラーの後ろにある、実行されない部分も見つけます。管理者と、必要な権限を持つ人は、ルールのオンとオフ、重要度、しきい値を環境ごとに変えられます。Power Automate ポータルの「デスクトップ フロー」のページで、フロー チェッカーを選んで設定します。

## 安全な停止

動いているフローに「きりのよいところで止まって」と頼む機能です。フローの中に「安全停止が要求済みかどうか」を置いた場所で確認し、後片付けをしてから止められます。コンソール、デザイナー、ポータルの実行の詳細から頼めます。効くのは親フローだけで、一時停止とは違います。

## トラブルシューティング ツール

PAD がうまく動かないときに、原因を調べる道具です。「ヘルプ」から開きます。調べられるのは次の分野です。

- インターネットへの接続
- サインイン
- Dataverse
- UI と Web の自動化
- ピクチャ イン ピクチャ
- インストール
- クラウドからの実行のための接続
- キャッシュ（一時的に保存したデータ）の削除（2602 から。動いている Power Automate も終わります）
- Windows のサインインにかかる時間（2608 から）

くわしいログ（詳細ログ）を取る機能もあります。動きが遅くなるので、問題を再現する間だけオンにします。クラウドから動かすときの問題は、マシンランタイムのアプリにある診断でも調べられます。

## 関連するレシピ

- [1件失敗しても、残りの処理を続ける]({{ '/recipes/flow-skip-error/' | relative_url }})
- [うまくいくまで何回かやり直す]({{ '/recipes/flow-retry/' | relative_url }})
- [エラーのときに画面の画像を付けてメールで知らせる]({{ '/recipes/flow-notify-error/' | relative_url }})
- [いつ何をしたかをテキスト ファイルに残す]({{ '/recipes/flow-log-file/' | relative_url }})

## 関連するエラー

- [エラーの文の読み方と、詳しい内容の取り出し方]({{ '/errors/how-to-read/' | relative_url }})
- [止まらないフローにする（エラー処理の基本）]({{ '/errors/error-handling/' | relative_url }})
- [構文エラーです]({{ '/errors/syntax-error/' | relative_url }})
- [End ステートメントがありません]({{ '/errors/block-end-missing/' | relative_url }})
