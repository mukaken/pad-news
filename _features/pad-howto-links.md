---
layout: post
title: "やりたいことから探す　PAD の公式ハウツー記事のまとめ"
date: 2026-12-24 11:40:00 +0900
group: howto
categories: [features]
summary: "Microsoft Learn にある PAD のハウツー記事を、変数、Excel、Web、画像などの目的別に全部並べたリンク集です。"
sources:
  - title: "デスクトップフローの紹介（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction"
  - title: "VBScript の廃止について（Windows IT Pro Blog・英語）"
    url: "https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-frequently-asked-questions/4581478"
  - title: "Exchange Online の基本認証の廃止（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-basic-authentication-exchange-online"
  - title: "Outlook.com の基本認証の終了（Microsoft サポート・英語）"
    url: "https://support.microsoft.com/en-us/topic/c5d65390-9676-4763-b41f-d7986499a90d"
---

機能やアクションの説明とは別に、Microsoft Learn には「こうしたいときはどうするか」という記事があります。目的別に全部並べました。リンク先は英語です。

## 変数

- [変数が数値かどうかを調べる](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/check-if-variable-numeric)
- [データテーブルから列を削除する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/delete-column-datatable)（Excel を使う古い方法です。今は「データ テーブルから列を削除する」アクションで直接消せます）
- [文字を日時に変える](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-text-datetime)
- [クラウドフローからデータテーブルを渡す](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/passing-datatable)
- [条件で AND や OR を使う](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/logical-operations-conditional-statements)

## メール

- [メールの本文に画像を入れる](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/add-images-email-messages)
- [共有メールボックスを使う](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/outlook-shared-mailbox)
- [2段階認証のアカウントでメールを使う](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/automate-emails-accounts-two-step-verification)（アプリ パスワードを使う方法です。Outlook.com のメールの送受信と、Microsoft 365 のメールの受信には、もう使えません。Microsoft 365 からの送信も、使えなくなる予定です）

## Excel・Word

VBScript は Windows で廃止が決まっています。2027年以降に出る Windows では最初からオフになり、その後なくなる予定です。新しく作るなら、列の幅は「Excel ワークシートが含む列/行のサイズを変更する」、Word の文字は「Word 文書から読み取る」のアクションが使えます。

- [CSV を Excel に変える](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-csv-excel)
- [Excel のマクロを動かす](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-macros-excel)
- [Excel のファイルに SQL を実行する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sql-queries-excel)
- [VBScript で列の幅を自動で合わせる](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/autofit-excel-columns-vbscript)
- [VBScript で隠れたシートを表示する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/unhide-excel-worksheets-vbscript)
- [VBScript で Excel を PDF にする](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-excel-pdf-vbscript)
- [VBScript で Word の文字を取り出す](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/extract-text-word-document)
- [Word の表からデータを取り出す](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/extract-data-from-word-table)

## 画像と OCR

- [解像度の違う PC で画像認識を使う](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/image-recognition-screen-resolution)
- [複数の言語が混ざった文書を OCR で読む](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/ocr-multilingual-documents)
- [画像を印刷する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/print-images)

## Windows とデスクトップアプリ

- [ハンドルでウィンドウを見分ける](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/identify-window-handle)
- [プロセス ID でウィンドウを閉じる](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/close-window-process-id)
- [ウィンドウの部品の属性を取り出す](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/extract-attributes-window-elements)
- [ウィンドウを確実に手前に出す](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/ensure-windows-become-focused)
- [ウィンドウの位置とサイズを調べる](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/get-position-size-window)
- [キーボードショートカットでアプリを操作する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/automate-applications-keyboard-shortcuts)
- [マウス、キーボード、OCR で操作する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/automate-using-mouse-keyboard-ocr)
- [ウィンドウの表示で変わる部品を操作する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/access-elements-depend-window)
- [Java アプリを自動化する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/java)
- [SAP GUI のスクリプトを有効にする](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sap-gui-scripting-configuration)
- [TeamViewer などの遠隔操作ソフトで PAD が固まるときの対処](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/handle-issues-when-using-remote-desktop-applications)
- [ターミナル セッションを開く設定をする](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/terminal-emulation-open-new-session)
- [UI とブラウザーの操作のタイムアウトを変える](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/ui-automation-change-timeout-configuration)

## Web ページ

- [新しいタブで開くリンクを扱う](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/links-open-new-tabs)（最初に出てくるオートメーション ブラウザーは廃止予定なので、ほかの方法を使います）
- [Web ページの情報を取り出す](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/retrieve-details-web-page)
- [Web の部品の位置とサイズを調べる](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/get-coordinates-size-web-element)
- [Web の部品を実際のマウスでクリックする](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/send-physical-clicks-web-element)
- [一覧のリンクを順に全部クリックする](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/click-elements-list-links)
- [ブラウザーの保存、開く、アップロードの画面を操作する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/automate-browser-prompts)
- [Web ページをスクロールする](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/scroll-web-page)
- [iframe の中の部品を操作する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/handle-iframes)
- [JavaScript で入力やクリックをする](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/populate-text-fields-click-links-javascript)

## データの変換

- [PowerShell でデータを変換する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-data-powershell)
- [Base64 を16進数に変える](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-base64-hexadecimal-format)

## データベース

- [Access に SQL を実行する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sql-queries-microsoft-access)
- [SQL の問題を調べる](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/troubleshoot-sql-queries)
- [接続文字列を設定する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/configure-connection-strings-for-db-actions)

## フローの実行と管理

- [フローから別のフローを動かす](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-desktop-flow-action)
- [カスタムフォームを扱う](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/handle-custom-forms)
- [パスワードを使う](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/use-passwords)
- [フローを共有する、書き出す](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/share-export-desktop-flows)
- [コネクタのアクションを使う](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/use-connector-actions)
- [コネクタを含むフローを共有する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/share-desktop-flows-that-contain-connector-actions)
- [接続に実行の所有者を設定する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/set-runowner-desktopflowconnection)
- [ソリューションの中のフローを小さくする](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/reduce-flow-size)
- [消したフローを元に戻す](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/restore-deleted-desktop-flow)
- [実行履歴のデータを消す](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/delete-desktop-flow-run-history)

## 無人実行と環境の設定

- [無人実行の画面の解像度を決める](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/set-screen-resolution-unattended-mode)
- [無人実行でトラブルシューティング ツールを使う](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-troubleshooter-unattended)
- [無人実行の失敗を調べる](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/troubleshoot-unattended-execution-failures)
- [Power Automate を管理者として動かす](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-power-automate-elevated-rights)（PC の前で動かすときの方法です。クラウドフローから動かすときは効きません）
- [管理者権限で動くアプリを操作できるようにする（UI アクセス、2.68 以降）](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/enable-ui-access)
- [Power Automate を更新する（前のバージョンに戻すのはサポート外）](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/update_power_automate)
- [プロキシを設定する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/proxy-settings)
- [サインイン接続で使うテナントを許可する](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/allowlist-tenant-for-connect-with-sign-in-and-registration)

## 関連するレシピ

- [逆引きレシピの一覧]({{ '/recipes/' | relative_url }})
