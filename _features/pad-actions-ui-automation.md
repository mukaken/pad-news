---
layout: post
title: "PADのアクション一覧　UI オートメーションとトリガー"
date: 2026-12-24 11:46:00 +0900
group: actions
categories: [features]
summary: "デスクトップアプリのウィンドウ、ボタン、入力欄、画像を操作するアクション33個と、UI の操作をきっかけに動くトリガーを紹介します。"
sources:
  - title: "UI オートメーションのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/uiautomation"
  - title: "トリガーのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/triggers"
  - title: "UI アクセスの有効化（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/enable-ui-access"
---

デスクトップアプリを、人の代わりに操作するグループです。ボタンや入力欄は「UI 要素」として取り込んで使います。管理者として動いているアプリを操作するときは、Power Automate も管理者として起動するか、2.68 以降なら UI アクセスを有効にします。

## ウィンドウの操作

「ウィンドウの取得」のほかは、対象のウィンドウを UI 要素、ウィンドウの番号（ハンドル）、タイトルやクラス名のどれかで指定します。

- **ウィンドウの取得**（Get window）：特定のウィンドウか、手前にあるウィンドウをつかみ、あとのアクションで使えるようにします。
- **ウィンドウにフォーカスする**（Focus window）：ウィンドウを手前に出します。
- **ウィンドウの状態の設定**（Set window state）：元のサイズ、最大化、最小化を切り替えます。
- **ウィンドウの表示方法を設定する**（Set window visibility）：ウィンドウを隠す、または表示します。
- **ウィンドウの移動**（Move window）：指定した位置にウィンドウを動かします。
- **ウィンドウのサイズ変更**（Resize window）：幅と高さを指定してサイズを変えます。
- **ウィンドウを閉じる**（Close window）：ウィンドウを閉じます。

## 画面の部品の操作

「アクションをシミュレートする」に対応した部品なら、実際のマウスやキーボードを動かさずに操作できます。

- **デスクトップを使用する**（Use desktop）：デスクトップやタスクバーの項目をクリックします。
- **ウィンドウの UI 要素をクリック**（Click UI element in window）：ボタンやリンクなど、指定した部品をクリックします。右クリックやダブルクリック、クリックする位置の調整もできます。
- **ウィンドウ内のボタンを押す**（Press button in window）：ボタンを押します。
- **ウィンドウ内のテキスト フィールドに入力する**（Populate text field in window）：入力欄に文字を入れます。置き換えるか、後ろに足すかを選べます。
- **ウィンドウ内のテキスト フィールドをフォーカス**（Focus text field in window）：入力欄にカーソルを置きます。
- **ウィンドウのチェック ボックスの状態を設定**（Set checkbox state in window）：チェックを付けるか外します。
- **ウィンドウのラジオ ボタンをオンにする**（Select radio button in window）：ラジオボタンを選びます。
- **ウィンドウでドロップ ダウン リストの値を設定する**（Set drop-down list value in window）：一覧から名前か番号で項目を選びます。選択の解除もできます。
- **ウィンドウでタブを選択**（Select tab in window）：タブを切り替えます。
- **ウィンドウ内のメニュー オプションを選択**（Select menu option in window）：メニューの項目を選びます。
- **ウィンドウ内のツリー ノードを展開/折りたたむ**（Expand/collapse tree node in window）：ツリーの枝を開くか閉じます。
- **ウィンドウの UI 要素の上にマウス ポインターを移動する**（Hover mouse over UI element in window）：部品の上にマウスを乗せます。
- **UI 要素をウィンドウ内にドラッグ アンド ドロップ**（Drag and drop UI element in window）：部品をつかんで、別の部品の上に落とします。

## 情報の読み取り

- **ウィンドウの詳細を取得する**（Get details of window）：タイトル、文字、位置とサイズ、プロセス名を取得します。
- **ウィンドウにある UI 要素の詳細を取得する**（Get details of a UI element in window）：部品の文字や属性の値を取得します。
- **ウィンドウにある選択済みチェック ボックスを取得する**（Get selected checkboxes in window）：選ばれているチェックボックスの名前か、1つの状態を取得します。
- **ウィンドウにある選択済みラジオ ボタンを取得する**（Get selected radio button in window）：選ばれているラジオボタンの名前か、1つの状態を取得します。
- **ウィンドウからデータを抽出する**（Extract data from window）：単独の値、リスト、表を取り出し、変数か Excel に入れます。
- **テーブルからデータを抽出する**（Extract data from table）：表やグリッドの中身を、データテーブルか Excel に取り出します。
- **UI 要素のスクリーンショットを取得する**（Take screenshot of UI element）：指定した部品だけを画像にして、クリップボード（既定）かファイルに保存します。

## 待つ・分ける

- **ウィンドウが次の条件を満たす場合**（If window）：ウィンドウが開いているか、手前にあるかで処理を分けます。
- **ウィンドウが次を含む場合**（If window contains）：ウィンドウの中に文字や部品があるかどうかで処理を分けます。
- **画像が存在する場合**（If image）：画面に指定した画像があるかどうかで処理を分けます。
- **ウィンドウを待機する**（Wait for window）：ウィンドウが開く、閉じる、手前に出る、手前から外れるまで待ちます。
- **ウィンドウ コンテンツを待機**（Wait for window content）：文字や部品が現れるか消えるまで待ちます。
- **画像を待機**（Wait for image）：画像が現れるか消えるまで待ち、見つかった場所を返します。

## トリガー（Triggers）

- **UI element event trigger**：指定した部品へのクリックやキー操作を待ち、操作があったら中のアクションを実行します。1回だけか、くり返し待つかを選べます。

## 公式リファレンスにまだ載っていないアクション

- **UI コントロールを取得**（Get UI control）：実行時の値で対象が変わる UI 要素を変数に入れます。1つのアクションで、値に応じて別の部品を操作できます。2606 で追加されました。
- **If virtual desktop available**：リモートデスクトップが使える状態かどうかで処理を分けます。2502 で追加されました。
- **Wait for virtual desktop**：リモートデスクトップが使えるようになるまで待ちます。2502 で追加されました。

UI 要素の取り込み方は[UI 要素とセレクターの記事]({{ '/features/pad-features-ui-elements/' | relative_url }})をご覧ください。
