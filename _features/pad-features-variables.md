---
layout: post
title: "PADの機能一覧　変数・データ型・式・Power Fx"
date: 2026-12-24 11:32:00 +0900
group: functions
categories: [features]
summary: "変数の種類と管理、データ型、%で囲む式の書き方、使えるプロパティ、Power Fx と予約語をまとめました。"
sources:
  - title: "変数の管理と変数ペイン（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-variables"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
  - title: "変数と%表記（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation"
  - title: "スコープ付き変数（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/scoped-variables"
  - title: "Power Fx（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/power-fx"
  - title: "自然言語から Power Fx（プレビュー）（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/natural-language-powerfx"
  - title: "予約語（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/reserved-keywords"
  - title: "Power Automate for desktop 2612 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2612"
  - title: "条件の使い方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-conditionals"
---

画像は、バージョン 2612 の画面です。押すと大きく表示できます。

## 変数の種類

- **フロー変数**：フローの中だけで使う変数です。
- **入力変数**：実行するときに、外から値を受け取ります。
- **出力変数**：クラウドフローや親フローに、結果を返します。
- **グローバル変数とローカル変数**：サブフローを作るときに「ローカル」を選ぶと、その中だけで使える変数を持てます。この選択は、サブフローを作ったあとでは変えられません。ローカルのサブフローからグローバル変数を使うときは `global.` が付きます。Power Fx のフローでは使えません。

入力変数と出力変数は、変数ペインの「＋」から作ります。

{% include shot.html file="features/screens/variables-add-menu.webp" alt="変数ペインの「＋」を押した画面。「入力」と「出力」が選べる" w="336" h="455" max="336" %}

## 変数ペイン

{% include shot.html file="features/screens/variables-pane.webp" alt="変数ペイン。入力、出力、フローの3つに分かれ、フロー変数が7つ並ぶ" w="337" h="460" max="337" %}

- 検索、名前の変更、使っている場所の検索、ピン留め、種類での絞り込みができます。
- **機密**の印を付けると、デバッグ中の値が隠れます。別の変数に移した値には引き継がれません（資格情報の変数は別で、移しても機密のままです）。アクションに直接書いたパスワードなどは、印を付けた変数に入れても、アクションの設定とフローの定義に見える形で残るので、書かないようにします。
- **既定値**をフロー変数に決めておくと、ほかに値が入っていないときに使われます。2606 で加わりました。途中のアクションから、既定値を使って動かすこともできます（Alt + F5）。
- デバッグで止めている間に、値を書き換えられます。
- 値をダブルクリックすると、表やカスタムオブジェクトの中身を開いて見られます。

## データ型

**基本の型**

- **テキスト**：文字です。
- **数値**：計算できる値です。
- **ブール値**：`%True%` か `%False%` です。
- **日時**：`%d"2026-12-24"%` のように書けます。

**まとまりを扱う型**

- **リスト**：1列に並んだ値です。`%List[0]%` で最初の項目、`%List[2:4]%` で3番目と4番目の項目を取り出します。番号は 0 から数え、終わりの番号の項目は含まれません。
- **データテーブル**：表です。`%Table[0]['列名']%` のように取り出します。
- **データ行**：表の1行です。
- **カスタムオブジェクト**：項目名と値の組です。JSON と相互に変えられます。
- **コネクタオブジェクト**：クラウドコネクタの結果です。使い方はカスタムオブジェクトと同じです。
- **PDF テーブル情報のリスト**：PDF から取り出した表の情報です。

**つかんだアプリや接続を表す型**

- **インスタンス**：Web ブラウザー、ウィンドウ、Excel、Word、PowerPoint、Outlook、Access
- **接続**：SQL、Exchange、FTP
- **セッションなど**：CMD、ターミナル、Active Directory のエントリ、EC2 クライアント、Azure クライアント

**アクションの結果で使う型**

- **ファイル関係**：ファイル、フォルダー、ファイルシステムオブジェクト、FTP ファイル、FTP ディレクトリ
- **メール**：メールメッセージ、Exchange のメール、Outlook のメール
- **Active Directory**：グループ情報、グループメンバー、ユーザー情報
- **AWS**：EC2 インスタンス、インスタンス情報、状態の変化、EBS スナップショット、EBS ボリューム
- **Azure**：リソースグループ、マネージドディスク、スナップショット、仮想マシン、仮想マシン情報、サブスクリプション
- **そのほか**：XML ノード、OCR エンジン、資格情報、機密の値、エラー、一般の値（作るときに型が決まらない値）

## よく使うプロパティ

`%変数名.プロパティ名%` で、くわしい情報を取り出せます。

| 型 | プロパティ |
|---|---|
| テキスト | Length、IsEmpty、ToUpper、ToLower、Trimmed |
| 日時 | Year、Month、Day、DayOfWeek、DayOfYear、Hour、Minute、Second |
| リスト | Count |
| データテーブル | RowsCount、Columns、IsEmpty、ColumnHeadersRow |
| データ行 | ColumnsCount、ColumnsNames |
| ファイル | FullName、Name、NameWithoutExtension、Extension、Directory、Size、CreationTime、LastModified、Exists など |
| フォルダー | FullName、Name、Parent、FilesCount、FoldersCount、CreationTime、LastModified、Exists など |
| メール | From、To、Cc、Date、Subject、Body、BodyText、Attachments など |
| エラー | Message、ActionName、ActionIndex、SubflowName、Location、ErrorDetails |
| 資格情報 | Username、Password |

## 式の書き方

計算や条件は `%` で囲みます。`%` の文字そのものを使いたいときは `%%` と書きます。

- **計算**：`+` `-` `*` `/`。文字どうしの `+` はつなげる意味になります。例：`%'合計は ' + Total%`
- **比較**：`=` `<>` `<` `<=` `>` `>=`。比べられるのは、同じ型の値どうしだけです。公式によると、「If」で型の違う値を比べると、条件はいつも偽になります。
- **論理**：`AND` `OR` `NOT`。例：`%Index = 1 OR Index = 2%`
- **関数**：`StartsWith`、`NotStartsWith`、`EndsWith`、`NotEndsWith`、`Contains`、`NotContains`、`IsEmpty`、`IsNotEmpty`。前の6つは、3つ目の値で大文字と小文字の違いを無視するかを決めます。
- **カスタムオブジェクトの関数**：`GetKeys` は項目名を、`GetValues` は値を、リストで取り出します。2612 で加わりました。

## Power Fx

Excel の数式に似た、Power Platform 共通の式です。フローを作るときに「Power Fx を有効にする」をオンにして使います。2612 からは、オンにしていないフローでも、「Power Fx 式を実行する」アクション（Evaluate Power Fx expression）で Power Fx の式を計算できます。いつもの式とは、次の点が違います。

- 式は `=` で始めます。
- リストの番号は 1 から始まります。
- 変数名の大文字と小文字を区別します。
- 変数は、使う前に値を入れておく必要があります。
- Switch、Case、Default case のアクションは使えません。

やりたいことを文章で書いて Power Fx の式を作る Copilot の機能（プレビュー）もあります。使えるのは、米国の環境で、職場または学校アカウントを使い、Power Fx をオンにしたフローだけです。

## 予約語

次の言葉は、変数名やカスタムオブジェクトの項目名には使えません。大文字と小文字は区別されません。

ACTION、AND、AS、BLOCK、CALL、CASE、DEFAULT、DISABLE、ELSE、END、ERROR、EXIT、FALSE、FOR、FOREACH、FROM、FUNCTION、GLOBAL、GOTO、IF、IMPORT、IN、INPUT、LABEL、LOOP、MAIN、MOD、NEXT、NO、NOT、ON、OR、OUTPUT、REPEAT、SET、STEP、SWITCH、THEN、THROW、TIMES、TO、TRUE、WAIT、WHILE、XOR、YES

変数を扱うアクションは[変数のアクション一覧]({{ '/features/pad-actions-variables/' | relative_url }})にあります。

## 関連するエラー

- [構文エラーです]({{ '/errors/syntax-error/' | relative_url }})
- [変数が存在しません、初期化されていません]({{ '/errors/variable-not-found/' | relative_url }})
- [型が合わない、演算子を適用できない]({{ '/errors/type-mismatch/' | relative_url }})
- [式を評価できません、0 で割る演算は許可されません]({{ '/errors/expression-failed/' | relative_url }})
