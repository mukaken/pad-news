---
layout: post
title: "PADのアクション一覧　条件・ループ・フローコントロール・フローの実行"
date: 2026-12-24 11:42:00 +0900
group: actions
categories: [features]
summary: "分岐、くり返し、エラー処理、サブフローや別のフローの呼び出しなど、流れを決めるアクション26個を紹介します。"
sources:
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "フロー コントロールのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "フローを実行するのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/runflow"
---

フローの道筋を決めるアクションです。4つのグループをまとめて紹介します。

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。設定画面が開かない7個のアクションには、画像がありません。

## 条件（Conditionals）

比べ方は「と等しい」「より大きい」「を含む」「空である」「空白である」など16種類から選べます。

- **If**：2つの値を比べ、条件に合うときだけ中のアクションを実行します。
  {% include shot.html file="features/conditionals/05-if.webp" alt="「If」の設定画面" w="658" h="388" %}
- **Else if**：前の If に合わなかったとき、別の条件を試します。
  {% include shot.html file="features/conditionals/04-else-if.webp" alt="「Else if」の設定画面" w="658" h="388" %}
- **Else**：どの条件にも合わなかったときの処理を書きます。
- **Switch**：1つの値を、いくつもの候補と順に比べる分岐の入れ物です。
  {% include shot.html file="features/conditionals/06-switch.webp" alt="「Switch」の設定画面" w="658" h="314" %}
- **Case**：Switch の中に置く候補です。値が合うと中のアクションを実行します。
  {% include shot.html file="features/conditionals/01-case.webp" alt="「Case」の設定画面" w="658" h="330" %}
- **Default case**：どの Case にも合わなかったときの処理を書きます。

## ループ（Loops）

- **Loop**：開始値、終了値、増分を決めて、決まった回数だけくり返します。今の番号は変数に入ります。
  {% include shot.html file="features/loops/02-loop.webp" alt="「Loop」の設定画面" w="658" h="378" %}
- **For each**：リスト、データテーブル、データ行の中身を、1つずつ順に処理します。
  {% include shot.html file="features/loops/01-for-each.webp" alt="「For each」の設定画面" w="658" h="314" %}
- **ループ条件**（Loop condition）：条件が成り立っている間、くり返します。
  {% include shot.html file="features/loops/04-loop-condition.webp" alt="「ループ条件」の設定画面" w="658" h="340" %}
- **次のループ**（Next loop）：残りのアクションを飛ばして、次の回に進みます。
- **ループを抜ける**（Exit loop）：その場でループを終えて、次のアクションに進みます。

## フロー コントロール（Flow control）

- **サブフローの実行**（Run subflow）：別のサブフローを実行し、終わると元の場所に戻ります。名前を式で指定して、実行時に呼び先を決めることもできます。
  {% include shot.html file="features/flow-control/05-run-subflow.webp" alt="「サブフローの実行」の設定画面" w="658" h="422" %}
- **サブフローの終了**（Exit subflow）：今のサブフローを抜けて、呼び出した場所に戻ります。
- **フローを停止する**（Stop flow）：フローを終わらせます。正常終了にするか、メッセージを付けてエラー終了にするかを選べます。
  {% include shot.html file="features/flow-control/07-stop-flow.webp" alt="「フローを停止する」の設定画面" w="658" h="314" %}
- **待機**（Wait）：指定した秒数だけ待ちます。
  {% include shot.html file="features/flow-control/13-wait.webp" alt="「待機」の設定画面" w="658" h="314" %}
- **ラベル**（Label）：「移動先」で飛ぶ先の目印を置きます。
  {% include shot.html file="features/flow-control/09-label.webp" alt="「ラベル」の設定画面" w="658" h="314" %}
- **移動先**（Go to）：ラベルを置いた場所に飛びます。エラーブロック、ループ、サブフローをまたいで飛ぶことはできません。
  {% include shot.html file="features/flow-control/14-go-to.webp" alt="「移動先」の設定画面" w="658" h="314" %}
- **コメント**（Comment）：フローの中にメモを残します。動作には影響しません。
  {% include shot.html file="features/flow-control/04-comment.webp" alt="「コメント」の設定画面" w="658" h="314" %}
- **リージョン**（Region）：アクションのまとまりに名前を付け、折りたためるようにします。動作には影響しません。
  {% include shot.html file="features/flow-control/10-region.webp" alt="「リージョン」の設定画面" w="658" h="314" %}
- **リージョンの終了**（End region）：リージョンの終わりを示します。必ずリージョンと組で使います。
- **End**：条件やループなど、ブロックの終わりを示します。
- **ブロック エラー発生時**（On block error）：囲んだアクションでエラーが起きたときの対応をまとめて決めます。再試行の回数と間隔も設定できます。設定すれば、0 で割ったときのような計算の誤りも拾えます。
  {% include shot.html file="features/flow-control/08-on-block-error.webp" alt="「ブロック エラー発生時」の設定画面" w="668" h="539" %}
- **最後のエラーを取得**（Get last error）：直前に起きたエラーの内容、起きた場所、アクション名を変数に入れます。
  {% include shot.html file="features/flow-control/12-get-last-error.webp" alt="「最後のエラーを取得」の設定画面" w="658" h="314" %}
- **カスタム エラーをスローする**（Throw custom error）：自分で決めた名前とメッセージのエラーを発生させます。「ブロック エラー発生時」の中で使います。
  {% include shot.html file="features/flow-control/01-throw-custom-error.webp" alt="「カスタム エラーをスローする」の設定画面" w="658" h="314" %}
- **安全停止が要求済みかどうか**（If safe stop requested）：安全な停止を頼まれているかを調べます。後片付けをしてから止めたいときに使います。
  {% include shot.html file="features/flow-control/02-if-safe-stop-is-requested.webp" alt="「安全停止が要求済みかどうか」の設定画面" w="658" h="314" %}

## フローを実行する（Run flow）

- **Desktop フローを実行**（Run desktop flow）：別のデスクトップフローを子フローとして呼び出します。入力変数を渡し、出力変数を受け取れます。
  {% include shot.html file="features/run-flow/01-run-desktop-flow.webp" alt="「Desktop フローを実行」の設定画面" w="618" h="418" %}

「フローの完了を待つ」設定を切ると、親フローと同時に動かせます。このとき、子フローの出力変数は受け取れません。同時に動かせるのは、子フローから呼んだものも合わせて6つまでで、親フローが終わると、動いている子フローも止まります。フローどうしが互いを呼び合う形は作れません。
