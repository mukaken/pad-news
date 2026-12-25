---
layout: post
title: "Microsoft Learn の PAD ドキュメント更新まとめ（2026年10月〜12月）"
date: 2026-12-25 10:30:00 +0900
categories: [docs]
summary: "10月1日から12月25日までに、PAD の公式ドキュメントは36ページ更新されました。中身の変化を確かめられた15ページを、変更前と変更後を並べて紹介します。"
sources:
  - title: "デスクトップ フローの概要（Microsoft Learn・日本語）"
    url: "https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/introduction"
  - title: "デスクトップ フローのドキュメント（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction"
---

Microsoft Learn にある PAD（デスクトップフロー）のドキュメント約230ページを調べました。2026年10月1日から12月25日までに英語版が更新されたのは**36ページ**で、そのうち**15ページ**で中身の変化を確かめられました。

| 確かめた結果 | ページ数 |
|---|---|
| 中身が変わっていた | 15 |
| 言い回しなどの手直しだけだった | 10 |
| 更新前の文章が手に入らず、変化が分からない | 11 |

とくに見ておきたいのは次の3つです。

- **クラウドからの実行**：実行所有者を明示した接続なら、埋め込んでいない接続参照も使えるようになりました。
- **自己復旧（自己修復）**：使う AI モデルが変わり、管理者が Anthropic を有効にする手順がなくなりました。
- **管理者向けのレジストリ設定**：管理者権限での実行、ログの保存先、開発者ツールの3つの説明が加わりました。

「変更後」は公式ページの内容を短く言い直したもので、「実務や検証への影響」には当サイトの見方が入っています。

## とくに影響が大きい6ページ

### [コネクタ アクションを含むデスクトップ フローを共有する](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/how-to/share-desktop-flows-that-contain-connector-actions)

更新日：日本語版 12月9日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/share-desktop-flows-that-contain-connector-actions) 12月9日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 2026年1月の版では、共同所有者がクラウドから実行するとき、フローが使う接続参照を**すべて**フローに埋め込む必要がありました。 |
| <span style="white-space:nowrap">変更後</span> | 接続に「実行所有者」（サービスプリンシパルなど）を明示している場合は、埋め込んでいない接続参照も使えると書かれました。実行所有者が、埋め込んでいない接続のそれぞれにアクセスできることが条件です。あわせて、ソリューションのインポートで埋め込みが外れる場合がある、という制限も加わりました。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | パイプラインで本番環境へ移しているチームは、インポートのあとに接続の持ち主が埋め込みをやり直す手順が要るかを確かめてください。埋め込みが残るのは、すべての接続を持つ人が手動でインポートしたときだけです。 |

### [デスクトップ フロー接続に実行所有者を設定する](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/how-to/set-runowner-desktopflowconnection)

更新日：日本語版 12月22日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/set-runowner-desktopflowconnection) 12月9日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 2025年10月の版では、実行所有者を明示した接続は、埋め込んでいないクラウドの接続を使うデスクトップフローの実行には使えない、とされていました。 |
| <span style="white-space:nowrap">変更後</span> | この制限がなくなりました。代わりに、埋め込んでいない接続を実行所有者に共有しておく必要があります。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | この制限を避けるために接続をすべて埋め込んでいた場合は、構成を見直せます。証明書ベースの認証だけに対応する点と、サービスプリンシパルが同じテナントにある必要がある点は変わっていません。 |

### [自己復旧 (プレビュー)](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/self-healing)

更新日：日本語版 12月3日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/self-healing) 11月23日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 10月29日の版では、GPT-4.1 mini と Claude Sonnet 4.5 の2つの AI モデルを使い、管理者が Anthropic のモデルを有効にする手順が必要でした。AI に渡す情報には、デスクトップ全体の画像が含まれていました。 |
| <span style="white-space:nowrap">変更後</span> | モデルが GPT-6 Luna に変わり、Anthropic を有効にする手順がなくなりました。デスクトップ全体の画像の代わりに、対象の部品がある親ウィンドウの画像を渡すと書かれています。部品そのものの画像と、親ウィンドウの題名を渡す点は変わりません。ポータルのアクションごとのログで、修復に使われたセレクターも見られるようになりました。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | 導入の手順書や、AI に渡る情報を社内で説明した資料があれば、直す箇所です。モデルが変わったので、大事なフローでは、選ばれる部品が正しいかをもう一度試すと安心です。2.66 以降と組織のプレミアムアカウントが必要な点、プレビューである点は同じです。管理者の設定がすべてなくなったわけではありません。日本など米国以外の環境では「地域間でデータを移動する」（Move data across regions）をオンにし、Power Automate の Copilot もオンにしておく必要があります。 |

### [Flow Automation エラーの修復 (非推奨)](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/repair-at-runtime)

更新日：日本語版 12月3日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/repair-at-runtime) 11月23日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 「プレビュー」と書かれていました。 |
| <span style="white-space:nowrap">変更後</span> | 「非推奨になる予定（to be deprecated）」という表記になり、上の自己復旧に置き換わると案内されました。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | 新しく使い始めるなら、自己復旧のほうを試すのがよさそうです。終了日は書かれていません。日本語版のタイトルは「非推奨」ですが、英語版は「予定」です。 |

### [デスクトップ用 Power Automate のガバナンス](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/governance)

更新日：日本語版 12月10日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/governance) 11月23日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 2026年7月の版には、次の3つのレジストリ設定の説明がありませんでした。 |
| <span style="white-space:nowrap">変更後</span> | `LaunchAgentAsAdmin`（クラウドからの実行を管理者権限で動かす）、`ExecutionLogsPath`（アクションの実行ログの保存先を変える）、`DisableDevTools`（開発者ツールを隠す）の説明が加わりました。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | [2609]({{ '/2026/09/17/pad-2609-release/' | relative_url }}) と [2610]({{ '/2026/10/15/pad-2610-release/' | relative_url }}) で入った管理者向けの機能を、公式の説明を見ながら設定できます。`LaunchAgentAsAdmin` は、必要なアクションだけでなく実行の仕組み全体が管理者権限になるので、使うマシンを絞るのが無難です。 |

### [ホスト型マシン グループ](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/hosted-machine-groups)

更新日：日本語版 12月22日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/hosted-machine-groups) 12月4日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 8月の日本語版には、Azure の「閲覧者」の役割と、ネットワーク接続を作る権限の違いについての注意書きがありませんでした。 |
| <span style="white-space:nowrap">変更後</span> | 閲覧者の役割で決まるのは、仮想ネットワークを探して選べるかどうかだけだと書かれました。ネットワーク接続を作れるかどうかは、Dataverse の Flow Machine Network テーブルの**作成（Create）**権限で決まります。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | 作れる人を絞りたいときは、閲覧者の役割を外すだけでは足りません。既定では、環境作成者（Environment Maker）のロールにこの作成権限が付いています。Dataverse のセキュリティロールも確認してください。 |

## そのほかに変わった9ページ

### [Power Automate のインストール](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/install)

更新日：日本語版 12月10日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/install) 11月25日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 8月の版では、MSI 版と Microsoft Store 版の選び方の説明が少なめでした。 |
| <span style="white-space:nowrap">変更後</span> | 管理者権限がなければ Store 版、マシンランタイムが必要なら MSI 版、という選び方が最初に書かれました。2.54 より前の MSI 版は、通知の「ダウンロード」からブラウザーで入手し、自分で実行して更新する手順に変わりました。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | 社内の導入手順書に、どちらの版を配るかの理由を書き足しやすくなりました。古い MSI 版が残っているマシンでは、更新に管理者権限が要ります。 |

### [マシンの管理](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/manage-machines)

更新日：日本語版 12月10日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-machines) 11月25日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 10月29日の版では、マシンの登録がどんなときに必要かがはっきり書かれていませんでした。 |
| <span style="white-space:nowrap">変更後</span> | PAD を入れて試すだけなら登録は不要で、クラウドから実行するときに必要だと書かれました。Store 版にはマシンランタイムが入っていないことも書かれています。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | 「マシンが一覧に出てこない」という相談では、まず Store 版かどうかを確かめると早そうです。Store 版のままでも、管理者権限があれば、MSI のインストーラーからマシンランタイムだけを足せます。説明が詳しくなったもので、機能の変更ではありません。 |

### [Power Automate コンソール](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/console)

更新日：日本語版 12月3日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/console) 11月23日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 8月の版では、タグに「プレビュー」が付いていました。 |
| <span style="white-space:nowrap">変更後</span> | タグの「プレビュー」表記がなくなり、設定の「更新」タブで新しい版を確かめられることが加わりました。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | タグは2025年9月の [2509]({{ '/2025/09/22/pad-2509-release/' | relative_url }}) で一般提供になっていて、説明があとから追いついた形です。プレビューであることを理由に使っていなかったなら、もう待つ必要はありません。職場か学校のアカウントと、v2 スキーマのフローで使えます。 |

### [デスクトップ フローの管理](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/manage)

更新日：日本語版 12月3日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage) 11月23日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 以前の版には、PAD のコンソールからフローを共有する手順がありませんでした。 |
| <span style="white-space:nowrap">変更後</span> | コンソールのフロー一覧から「共有」を開く手順が加わりました。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | [2611]({{ '/2026/11/10/pad-2611-release/' | relative_url }}) で入った共有画面の公式の手順です。ポータルを開かずに共有できます。 |

### [データベース アクションのリファレンス](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/actions-reference/database)

更新日：日本語版 12月2日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/database) 11月23日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 2025年7月の版には、接続先の種類を選ぶ項目がありませんでした。 |
| <span style="white-space:nowrap">変更後</span> | 「SQL 接続を開く」と「SQL ステートメントの実行」に「接続の種類」が加わり、OLE DB/ODBC（既定）、Microsoft SQL Server、Oracle から選べます。「ネイティブ データベース プロバイダーを使用できない」という例外も増えました。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | 既定は OLE DB/ODBC です。Oracle は [2609]({{ '/2026/09/17/pad-2609-release/' | relative_url }})、SQL Server は [2611]({{ '/2026/11/10/pad-2611-release/' | relative_url }}) から選べます。Oracle には、Oracle のクライアント ライブラリを自分で用意する必要があります。直接つなぐときは、エラー処理に新しい例外も入れておくと安心です。 |

### [マウスとキーボードのアクションのリファレンス](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/actions-reference/mouseandkeyboard)

更新日：日本語版 12月2日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/mouseandkeyboard) 11月23日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 10月に見た日本語版には、キーボードの配列を切り替えるアクションの説明がありませんでした。 |
| <span style="white-space:nowrap">変更後</span> | 「キーボード識別子を設定する」の説明が加わりました。一覧から選ぶほか、10進数の番号や変数でも指定できます。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | 日本語と英語のキーボードが混ざる環境で、記号の入力がずれるときに試せます。 |

### [AI Builder アクションのリファレンス](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/actions-reference/aibuilder)

更新日：日本語版 12月2日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/aibuilder) 11月23日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 以前の版には、次の3つのアクションがありませんでした。 |
| <span style="white-space:nowrap">変更後</span> | 「標準エンティティの抽出」「ドキュメントの処理」「画像またはドキュメント内のテキストを認識する」の説明が加わりました。どれもプレビューです。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | [2611]({{ '/2026/11/10/pad-2611-release/' | relative_url }}) のリリースノートになかったアクション名が、これで分かりました。画像や文書を渡す2つは、先に base64 という形式に変換しておく必要があります。 |

### [Power Automate 環境アクションのリファレンス](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/actions-reference/powerautomateenvironment)

更新日：日本語版 12月2日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/powerautomateenvironment) 11月23日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 2026年2月の版にあったのは、環境変数を1つ取得するアクションだけでした。 |
| <span style="white-space:nowrap">変更後</span> | 環境の情報を取る「環境メタデータを取得する」、フロー名や実行 ID を取る「フロー メタデータを取得する」、環境変数をまとめて取るアクションが加わり、4つになりました。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | 実行 ID をログやメールに入れると、失敗した実行を探しやすくなります。実行 ID が取れるのは [2611]({{ '/2026/11/10/pad-2611-release/' | relative_url }}) からです。日本語版では、1つ取るアクションとまとめて取るアクションの見出しが同じなので、英語名（Retrieve environment variable と variables）で見分けてください。 |

### [Power Automate ブラウザー拡張機能のインストール](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/install-browser-extensions)

更新日：日本語版 12月2日、[英語版](https://learn.microsoft.com/en-us/power-automate/desktop-flows/install-browser-extensions) 10月29日

| 項目 | 内容 |
|---|---|
| <span style="white-space:nowrap">変更前</span> | 2025年8月の版には、拡張機能のファイルを直接ダウンロードするリンクがありませんでした。 |
| <span style="white-space:nowrap">変更後</span> | Edge、Chrome、Firefox の最新の拡張機能ファイルへの直接リンクが加わりました。 |
| <span style="white-space:nowrap">実務や検証<br>への影響</span> | ストアを開けない社内のパソコンに入れるとき、ファイルを用意しやすくなります。2.27 以降の PAD なら、インストール先の `BrowserExtensions` フォルダーにも拡張機能のファイルが入っています。 |

## 手直しだけだった10ページ

言い回しやリンクの整理が中心で、機能や手順の変化は見つかりませんでした。

- アクションのリファレンス：スクリプト、変数、Excel、Outlook、フロー制御、Web オートメーション
- 機能の説明：ホスト型マシン、Copilot による実行状況の分析、プレミアム機能、Copilot による記録

## 確かめられなかったこと

- **11ページの変化**：更新前の文章が手に入りませんでした。URL とショートカットからの実行、ユーザーマッピング、フローチャート形式のデザイナー（プレビュー）、変数のデータ型、Dynamics 365 Customer Service の RPA、Power Platform と Power Fx のアクション、容量に関する4ページです。
- **変わった正確な日**：更新日は、そのページが最後に更新された日です。それぞれの変更は、比べた古い版の日から更新日までのどこかで入ったものです。
- **実際の動作**：文書を読み比べた結果で、PAD を動かして確かめたものではありません。

日本語版は機械翻訳を含み、英語版と意味が違う箇所があります。たとえば共有のページは、英語で「埋め込まれていない接続」とある部分が「埋め込み接続」と訳されています。この記事では、違いがあるときは英語版に合わせました。
