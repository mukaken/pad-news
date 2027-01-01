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
  - title: "Power Automate for desktop 2502 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2502"
  - title: "Power Automate for desktop 2607 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2607"
---

デスクトップアプリを、人の代わりに操作するグループです。ボタンや入力欄は「UI 要素」として取り込んで使います。管理者として動いているアプリを操作するときは、Power Automate も管理者として起動するか、2.68 以降なら UI アクセスを有効にします（既定はオフで、レジストリで設定します）。UI アクセスを使うときも、管理者として動いているアプリの部品は、Ctrl キーを押しながらのクリックではうまく取り込めないので、「UI 要素を調査する」の画面から取り込みます。

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

「試した設定」と「結果」は、2026年12月25日に、バージョン 2612（11.2612.152.0）で実際に動かした記録です。主な設定だけを書いています。書いてある設定で動いたことを示すもので、ほかの選択肢は、ほとんど試していません。値は試験用で、文字の値には、ファイルから変数に読み込んで渡したものもあります。この記録がないアクションは、確認が済んでいないだけで、動かないという意味ではありません。

## ウィンドウの操作

「ウィンドウの取得」のほかは、対象のウィンドウを UI 要素、ウィンドウの番号（ハンドル）、タイトルやクラス名のどれかで指定します。

- **ウィンドウの取得**（Get window）：特定のウィンドウか、手前にあるウィンドウをつかみ、あとのアクションで使えるようにします。
  <span class="tested"><b>試した設定：</b>フォアグラウンド ウィンドウ</span>
  <span class="tested"><b>結果：</b>ウィンドウのインスタンスと、`Power Automate` で始まるタイトルが返った。タイトルが返るのは、フォアグラウンド ウィンドウを選んだときだけ。</span>
  {% include shot.html file="features/ui-automation-windows/01-get-window.webp" alt="「ウィンドウの取得」の設定画面" w="582" h="419" %}
- **ウィンドウにフォーカスする**（Focus window）：ウィンドウを手前に出します。
  <span class="tested"><b>試した設定：</b>インスタンス/ハンドルごと</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。もともと手前にあるウィンドウなので、見た目は変わらない。インスタンスを空のまま保存すると「空にできません。」になった。</span>
  {% include shot.html file="features/ui-automation-windows/02-focus-window.webp" alt="「ウィンドウにフォーカスする」の設定画面" w="582" h="393" %}
- **ウィンドウの状態の設定**（Set window state）：元のサイズ、最大化、最小化を切り替えます。
  <span class="tested"><b>試した設定：</b>インスタンス/ハンドルごと、復元済み（既定）と最大化の2回</span>
  <span class="tested"><b>結果：</b>どちらもエラーなく終わり、最後に最大化された。</span>
  {% include shot.html file="features/ui-automation-windows/03-set-window-state.webp" alt="「ウィンドウの状態の設定」の設定画面" w="582" h="393" %}
- **ウィンドウの表示方法を設定する**（Set window visibility）：ウィンドウを隠す、または表示します。
  <span class="tested"><b>試した設定：</b>インスタンス/ハンドルごと、表示</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。もともと見えているウィンドウなので、見た目は変わらない。非表示は試していない。</span>
  {% include shot.html file="features/ui-automation-windows/04-set-window-visibility.webp" alt="「ウィンドウの表示方法を設定する」の設定画面" w="582" h="393" %}
- **ウィンドウの移動**（Move window）：指定した位置にウィンドウを動かします。
  <span class="tested"><b>試した設定：</b>インスタンス/ハンドルごと、X 2、Y 2</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。移動した位置は目で見ていない。</span>
  {% include shot.html file="features/ui-automation-windows/05-move-window.webp" alt="「ウィンドウの移動」の設定画面" w="582" h="405" %}
- **ウィンドウのサイズ変更**（Resize window）：幅と高さを指定してサイズを変えます。
  <span class="tested"><b>試した設定：</b>インスタンス/ハンドルごと、幅 2、高さ 2</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。変わったあとの大きさは目で見ていない。</span>
  {% include shot.html file="features/ui-automation-windows/06-resize-window.webp" alt="「ウィンドウのサイズ変更」の設定画面" w="582" h="405" %}
- **ウィンドウを閉じる**（Close window）：ウィンドウを閉じます。
  <span class="tested"><b>試した設定：</b>タイトルやクラスごと、開いている画像のウィンドウ（一覧から選択）、クラスは空</span>
  <span class="tested"><b>結果：</b>そのウィンドウが閉じた。クラスは空でも動いた。</span>
  {% include shot.html file="features/ui-automation-windows/07-close-window.webp" alt="「ウィンドウを閉じる」の設定画面" w="582" h="393" %}

## 画面の部品の操作

「ウィンドウの UI 要素をクリック」「ウィンドウ内のボタンを押す」「ウィンドウ内のテキスト フィールドに入力する」では、「アクションをシミュレートする」をオンにすると、ウィンドウを手前に出さず、実際のマウスやキーボードも使わずに操作できます。既定はオフです。対応していない部品もあり、クリックでは左クリックだけに使えます。

- **デスクトップを使用する**（Use desktop）：デスクトップやタスクバーの項目をクリックします。
  {% include shot.html file="features/ui-automation/05-use-desktop.webp" alt="「デスクトップを使用する」の設定画面" w="582" h="393" %}
- **ウィンドウの UI 要素をクリック**（Click UI element in window）：ボタンやリンクなど、指定した部品をクリックします。右クリックやダブルクリック、クリックする位置の調整もできます。
  {% include shot.html file="features/ui-automation/10-click-ui-element-in-window.webp" alt="「ウィンドウの UI 要素をクリック」の設定画面" w="582" h="393" %}
- **ウィンドウ内のボタンを押す**（Press button in window）：ボタンを押します。
  {% include shot.html file="features/ui-automation-form-filling/03-press-button-in-window.webp" alt="「ウィンドウ内のボタンを押す」の設定画面" w="582" h="393" %}
- **ウィンドウ内のテキスト フィールドに入力する**（Populate text field in window）：入力欄に文字を入れます。置き換えるか、後ろに足すかを選べます。
  {% include shot.html file="features/ui-automation-form-filling/02-populate-text-field-in-window.webp" alt="「ウィンドウ内のテキスト フィールドに入力する」の設定画面" w="582" h="481" %}
- **ウィンドウ内のテキスト フィールドをフォーカス**（Focus text field in window）：入力欄にカーソルを置きます。
  {% include shot.html file="features/ui-automation-form-filling/01-focus-text-field-in-window.webp" alt="「ウィンドウ内のテキスト フィールドをフォーカス」の設定画面" w="582" h="393" %}
- **ウィンドウのチェック ボックスの状態を設定**（Set checkbox state in window）：チェックを付けるか外します。
  {% include shot.html file="features/ui-automation-form-filling/05-set-checkbox-state-in-window.webp" alt="「ウィンドウのチェック ボックスの状態を設定」の設定画面" w="582" h="393" %}
- **ウィンドウのラジオ ボタンをオンにする**（Select radio button in window）：ラジオボタンを選びます。
  {% include shot.html file="features/ui-automation-form-filling/04-select-radio-button-in-window.webp" alt="「ウィンドウのラジオ ボタンをオンにする」の設定画面" w="582" h="393" %}
- **ウィンドウでドロップ ダウン リストの値を設定する**（Set drop-down list value in window）：一覧から名前か番号で項目を選びます。選択の解除もできます。
  {% include shot.html file="features/ui-automation-form-filling/06-set-drop-down-list-value-in-window.webp" alt="「ウィンドウでドロップ ダウン リストの値を設定する」の設定画面" w="582" h="393" %}
- **ウィンドウでタブを選択**（Select tab in window）：タブを切り替えます。
  {% include shot.html file="features/ui-automation/07-select-tab-in-window.webp" alt="「ウィンドウでタブを選択」の設定画面" w="582" h="393" %}
- **ウィンドウ内のメニュー オプションを選択**（Select menu option in window）：メニューの項目を選びます。
  {% include shot.html file="features/ui-automation/11-select-menu-option-in-window.webp" alt="「ウィンドウ内のメニュー オプションを選択」の設定画面" w="582" h="393" %}
- **ウィンドウ内のツリー ノードを展開/折りたたむ**（Expand/collapse tree node in window）：ツリーの枝を開くか閉じます。
  {% include shot.html file="features/ui-automation/13-expand-collapse-tree-node-in-window.webp" alt="「ウィンドウ内のツリー ノードを展開/折りたたむ」の設定画面" w="582" h="431" %}
- **ウィンドウの UI 要素の上にマウス ポインターを移動する**（Hover mouse over UI element in window）：部品の上にマウスを乗せます。
  {% include shot.html file="features/ui-automation/09-hover-mouse-over-ui-element-in-window.webp" alt="「ウィンドウの UI 要素の上にマウス ポインターを移動する」の設定画面" w="582" h="393" %}
- **UI 要素をウィンドウ内にドラッグ アンド ドロップ**（Drag and drop UI element in window）：部品をつかんで、別の部品の上に落とします。
  {% include shot.html file="features/ui-automation/12-drag-and-drop-ui-element-in-window.webp" alt="「UI 要素をウィンドウ内にドラッグ アンド ドロップ」の設定画面" w="582" h="393" %}

## 情報の読み取り

- **ウィンドウの詳細を取得する**（Get details of window）：タイトル、文字、位置とサイズ、プロセス名を取得します。
  {% include shot.html file="features/ui-automation-data-extraction/01-get-details-of-window.webp" alt="「ウィンドウの詳細を取得する」の設定画面" w="582" h="419" %}
- **ウィンドウにある UI 要素の詳細を取得する**（Get details of a UI element in window）：部品の文字や属性の値を取得します。
  {% include shot.html file="features/ui-automation-data-extraction/02-get-details-of-ui-element-in-window.webp" alt="「ウィンドウにある UI 要素の詳細を取得する」の設定画面" w="582" h="419" %}
- **ウィンドウにある選択済みチェック ボックスを取得する**（Get selected checkboxes in window）：選ばれているチェックボックスの名前か、1つの状態を取得します。
  {% include shot.html file="features/ui-automation-data-extraction/03-get-selected-checkboxes-in-window.webp" alt="「ウィンドウにある選択済みチェック ボックスを取得する」の設定画面" w="582" h="419" %}
- **ウィンドウにある選択済みラジオ ボタンを取得する**（Get selected radio button in window）：選ばれているラジオボタンの名前か、1つの状態を取得します。
  {% include shot.html file="features/ui-automation-data-extraction/04-get-selected-radio-button-in-window.webp" alt="「ウィンドウにある選択済みラジオ ボタンを取得する」の設定画面" w="582" h="419" %}
- **ウィンドウからデータを抽出する**（Extract data from window）：単独の値、リスト、表を取り出し、変数か Excel に入れます。
  {% include shot.html file="features/ui-automation-data-extraction/05-extract-data-from-window.webp" alt="「ウィンドウからデータを抽出する」の設定画面" w="582" h="419" %}
- **テーブルからデータを抽出する**（Extract data from table）：表やグリッドの中身を、データテーブルか Excel に取り出します。
  {% include shot.html file="features/ui-automation-data-extraction/07-extract-data-from-table.webp" alt="「テーブルからデータを抽出する」の設定画面" w="582" h="419" %}
- **UI 要素のスクリーンショットを取得する**（Take screenshot of UI element）：指定した部品だけを画像にして、クリップボード（既定）かファイルに保存します。
  {% include shot.html file="features/ui-automation-data-extraction/06-take-screenshot-of-ui-element.webp" alt="「UI 要素のスクリーンショットを取得する」の設定画面" w="582" h="393" %}

## 待つ・分ける

- **ウィンドウが次の条件を満たす場合**（If window）：ウィンドウが開いているか、手前にあるかで処理を分けます。
  <span class="tested"><b>試した設定：</b>インスタンス/ハンドルごと、開いている（既定）</span>
  <span class="tested"><b>結果：</b>条件に合い、中のアクションが動いた。</span>
  {% include shot.html file="features/ui-automation/14-if-window.webp" alt="「ウィンドウが次の条件を満たす場合」の設定画面" w="620" h="346" %}
- **ウィンドウが次を含む場合**（If window contains）：ウィンドウの中に文字や部品があるかどうかで処理を分けます。
  {% include shot.html file="features/ui-automation/02-if-window-contains.webp" alt="「ウィンドウが次を含む場合」の設定画面" w="582" h="393" %}
- **画像が存在する場合**（If image）：画面に指定した画像があるかどうかで処理を分けます。
  {% include shot.html file="features/ui-automation/06-if-image.webp" alt="「画像が存在する場合」の設定画面" w="582" h="687" %}
- **ウィンドウを待機する**（Wait for window）：ウィンドウが開く、閉じる、手前に出る、手前から外れるまで待ちます。
  <span class="tested"><b>試した設定：</b>インスタンス/ハンドルごと、開く（既定）</span>
  <span class="tested"><b>結果：</b>すでに開いているウィンドウなので、待たずに次へ進んだ。</span>
  {% include shot.html file="features/ui-automation/15-wait-for-window.webp" alt="「ウィンドウを待機する」の設定画面" w="582" h="401" %}
- **ウィンドウ コンテンツを待機**（Wait for window content）：文字や部品が現れるか消えるまで待ちます。「UI 要素の状態を確認する」をオンにすると、部品が有効か無効になるまで待つこともできます。
  {% include shot.html file="features/ui-automation/01-wait-for-window-content.webp" alt="「ウィンドウ コンテンツを待機」の設定画面" w="582" h="395" %}
- **画像を待機**（Wait for image）：画像が現れるか消えるまで待ち、見つかった場所を返します。
  {% include shot.html file="features/ui-automation/08-wait-for-image.webp" alt="「画像を待機」の設定画面" w="582" h="769" %}

## トリガー（Triggers）

- **UI element event trigger**：指定した部品へのクリックやキー操作を待ち、操作があったら中のアクションを実行します。1回だけ（既定）か、くり返し待つかを選べます。2607 で追加されました。
  {% include shot.html file="features/triggers/01-ui-element-event-trigger.webp" alt="「UI element event trigger」の設定画面" w="582" h="633" %}

## 公式リファレンスにまだ載っていないアクション

{% include plan-line.html plan="unclear" text="公式の一覧にまだ載っていないため、料金の条件を確かめられていません。" %}

- **UI コントロールを取得**（Get UI control）：実行時の値で対象が変わる UI 要素を変数に入れます。1つのアクションで、値に応じて別の部品を操作できます。2606 で追加されました。
  {% include shot.html file="features/ui-automation-data-extraction/08-get-ui-control.webp" alt="「UI コントロールを取得」の設定画面" w="620" h="295" %}
- **仮想デスクトップが使用可能な場合**（If virtual desktop available）：リモートデスクトップが使える状態かどうかで処理を分けます。どのデスクトップかは、その中の UI 要素で指定します。2502 で追加されました。
  {% include shot.html file="features/ui-automation/03-if-virtual-desktop-is-available.webp" alt="「仮想デスクトップが使用可能な場合」の設定画面" w="582" h="393" %}
- **仮想デスクトップを待機する**（Wait for virtual desktop）：リモートデスクトップが使えるようになるまで待ちます。こちらも、その中の UI 要素で指定します。2502 で追加されました。
  {% include shot.html file="features/ui-automation/04-wait-for-virtual-desktop.webp" alt="「仮想デスクトップを待機する」の設定画面" w="582" h="393" %}

UI 要素の取り込み方は[UI 要素とセレクターの記事]({{ '/features/pad-features-ui-elements/' | relative_url }})をご覧ください。

## 関連するレシピ

- [アプリを起動して、画面が出てから操作する]({{ '/recipes/app-launch-wait/' | relative_url }})
- [ときどき出る確認画面を閉じる]({{ '/recipes/app-popup-close/' | relative_url }})
- [ボタンを選べないアプリをキーボードで操作する]({{ '/recipes/app-keyboard/' | relative_url }})

## 関連するエラー

- [UI 要素を取得できません]({{ '/errors/ui-element-not-found/' | relative_url }})
- [ウィンドウを取得できません]({{ '/errors/window-not-found/' | relative_url }})
- [エラーは出ないのに、クリックや入力が効かない]({{ '/errors/ui-click-no-effect/' | relative_url }})
- [アクションはタイムアウトの秒数以内に完了しませんでした]({{ '/errors/ui-timeout/' | relative_url }})
- [クリックや入力のシミュレーションに失敗しました]({{ '/errors/ui-simulate-failed/' | relative_url }})
- [アプリの権限が違うとき、画面がロックされているとき（UIPI）]({{ '/errors/app-elevated/' | relative_url }})
- [アプリの画面操作のエラーをすべて見る]({{ '/errors/#ui' | relative_url }})
