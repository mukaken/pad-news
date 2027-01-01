---
layout: post
title: "PADのアクション一覧　暗号化・資格情報・環境変数"
date: 2026-12-24 11:54:00 +0900
group: actions
categories: [features]
summary: "文字やファイルの暗号化、パスワードの安全な取り出し、Power Platform の環境変数の読み取りをするアクション16個を紹介します。"
sources:
  - title: "暗号化のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/cryptography"
  - title: "PGP 暗号化のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/pgp"
  - title: "CyberArkのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/cyberark"
  - title: "Power Automate シークレット変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/powerautomatesecretvariables"
  - title: "Power Automate 環境のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/powerautomateenvironment"
  - title: "ユーザーマッピング（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-user-mapping"
  - title: "Azure Key Vault の資格情報（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-azurekeyvault-credential"
  - title: "Power Automate for desktop 2610 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2610"
---

パスワードや秘密のデータを、フローの中に直接書かずに扱うためのグループです。

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

「試した設定」と「結果」は、2026年12月25日に、バージョン 2612（11.2612.152.0）で実際に動かした記録です。主な設定だけを書いています。書いてある設定で動いたことを示すもので、ほかの選択肢は、ほとんど試していません。値は試験用で、文字の値には、ファイルから変数に読み込んで渡したものもあります。この記録がないアクションは、確認が済んでいないだけで、動かないという意味ではありません。

## 暗号化（Cryptography）

{% include plan-line.html plan="free" %}

暗号化は AES、ハッシュは SHA256、SHA384、SHA512 に対応しています。元に戻すときは、暗号化したときと同じキー、文字コード、キーの長さなどが必要です。ソルトや初期化ベクトルを使ったときは、出力された値も元に戻すのに使うので、保存しておきます。キーを設定画面に直接入力したときは、その PC でしか使えません。別の PC でフローを開いたら、入れ直してください。

- **AES でテキストを暗号化**（Encrypt text with AES）：文字を暗号化します。
  <span class="tested"><b>試した設定：</b>カンマだけのテキスト、キー `0`（変数で指定）、エンコードは Unicode（既定）</span>
  <span class="tested"><b>結果：</b>暗号化した文字が返った。キーを変数で渡すと、フロー チェッカーに「安全でないパスワード セキュリティ」の警告が出る（実行はできる）。</span>
  {% include shot.html file="features/cryptography/01-encrypt-text-with-aes.webp" alt="「AES でテキストを暗号化」の設定画面" w="582" h="417" %}
- **AES でテキストを解読する**（Decrypt text with AES）：暗号化した文字を元に戻します。
  <span class="tested"><b>試した設定：</b>「AES でテキストを暗号化」の結果と、同じキー `0`</span>
  <span class="tested"><b>結果：</b>元のテキストに戻った。</span>
  {% include shot.html file="features/cryptography/02-decrypt-text-with-aes.webp" alt="「AES でテキストを解読する」の設定画面" w="582" h="417" %}
- **AES でファイルから暗号化**（Encrypt from file with AES）：テキストファイルの中身を、暗号化した文字に変えます。
  <span class="tested"><b>試した設定：</b>テキストファイル、キー `44`、エンコードは Unicode（既定）</span>
  <span class="tested"><b>結果：</b>暗号化した文字がテキストで返った。44文字のキーでは「ファイルを暗号化できませんでした」のエラーになった。</span>
  {% include shot.html file="features/cryptography/03-encrypt-from-file-with-aes.webp" alt="「AES でファイルから暗号化」の設定画面" w="582" h="417" %}
- **AES でファイルに解読する**（Decrypt to file with AES）：暗号化した文字を元に戻し、ファイルに保存します。
  <span class="tested"><b>試した設定：</b>暗号化したテキストと同じキー `44`、同じ名前があるときは連番を付ける（既定）</span>
  <span class="tested"><b>結果：</b>名前に (2) が付いたファイルができ、中身は元と同じだった。</span>
  {% include shot.html file="features/cryptography/04-decrypt-to-file-with-aes.webp" alt="「AES でファイルに解読する」の設定画面" w="582" h="512" %}
- **テキストをハッシュ化します**（Hash text）：文字のハッシュ値を求めます。
  <span class="tested"><b>試した設定：</b>SHA256（既定）、エンコードは Unicode（既定）、テキスト `0`</span>
  <span class="tested"><b>結果：</b>`5PYNCqbX` で始まる Base64 の文字が返った。</span>
  {% include shot.html file="features/cryptography/05-hash-text.webp" alt="「テキストをハッシュ化します」の設定画面" w="582" h="393" %}
- **ファイルをハッシュ化します**（Hash from file）：ファイルのハッシュ値を求めます。中身が変わっていないかの確認に使えます。
  <span class="tested"><b>試した設定：</b>SHA256（既定）、エンコードは Unicode（既定）、BOM 付きのテキストファイル</span>
  <span class="tested"><b>結果：</b>`aQ7qaCHZ` で始まる Base64 の文字が返った。ファイル全体の SHA256 とは一致せず、ほかの道具で出した値と違うことがある。</span>
  {% include shot.html file="features/cryptography/06-hash-from-file.webp" alt="「ファイルをハッシュ化します」の設定画面" w="582" h="393" %}
- **キーを使ってテキストをハッシュ化**（Hash text with key）：キー付きのハッシュ値（HMAC）を文字から求めます。
  <span class="tested"><b>試した設定：</b>HMAC SHA256（既定）、テキスト `0`、キー `0`</span>
  <span class="tested"><b>結果：</b>`wiHkf4M/` で始まる Base64 の文字が返った。</span>
  {% include shot.html file="features/cryptography/07-hash-text-with-key.webp" alt="「キーを使ってテキストをハッシュ化」の設定画面" w="582" h="429" %}
- **キーを使ってファイルをハッシュ化**（Hash from file with key）：キー付きのハッシュ値（HMAC）をファイルから求めます。
  <span class="tested"><b>試した設定：</b>HMAC SHA256（既定）、エンコードは Unicode（既定）</span>
  <span class="tested"><b>結果：</b>`1IAAL6d8` で始まる Base64 の文字が返った。</span>
  {% include shot.html file="features/cryptography/08-hash-from-file-with-key.webp" alt="「キーを使ってファイルをハッシュ化」の設定画面" w="582" h="429" %}

## PGP 暗号化（PGP Cryptography）

{% include plan-line.html plan="free" %}

2607 で加わったグループです。

- **Encrypt file with PGP**：相手の公開キーでファイルを暗号化します。暗号の方式は AES-256 が既定です。
  {% include shot.html file="features/pgp-cryptography/02-encrypt-file-with-pgp.webp" alt="「Encrypt file with PGP」の設定画面" w="582" h="535" %}
- **Decrypt file with PGP**：自分の秘密キーとパスフレーズで、暗号化されたファイルを元に戻します。
  {% include shot.html file="features/pgp-cryptography/01-decrypt-file-with-pgp.webp" alt="「Decrypt file with PGP」の設定画面" w="582" h="440" %}

## 資格情報

{% include plan-line.html plan="paid" text="「認証情報の取得」の条件です。「CyberArk からパスワードを取得」には CyberArk の契約が必要で、PAD の側の条件は公式ページに書かれていません。" %}

- **認証情報の取得**（Get credential）：Power Automate ポータルで作った資格情報から、ユーザー名とパスワードを取り出します。フローを実行するユーザーごとに使う資格情報を切り替える「ユーザーマッピング」も選べます（2.71 以降）。中身は CyberArk か Azure Key Vault に置きます。実行のときにだけ取り出され、ログには残りません。選べるのは、デスクトップフローで使う資格情報として作ったものだけです。フローを動かす PC は、コンソールやデザイナーから動かすときも、マシンとして登録しておく必要があります。
  {% include shot.html file="features/power-automate-secret-variables/01-get-credential.webp" alt="「認証情報の取得」の設定画面" w="582" h="393" %}

- **CyberArk からパスワードを取得**（Get password from CyberArk）：CyberArk のサーバーに直接問い合わせて、パスワードを取り出します。CyberArk の Central Credential Provider の Web サービスを使います。NTLM 認証には対応していません。
  {% include shot.html file="features/cyberark/01-get-password-from-cyberark.webp" alt="「CyberArk からパスワードを取得」の設定画面" w="582" h="700" %}

## Power Automate 環境（Power Automate environment）

{% include plan-line.html plan="unclear" text="公式ページに、料金の条件が書かれていません。" %}

新しいグループなので、使えるバージョンに注意してください。1つ読み取るアクションは 2602、環境とフローの情報を取るアクションは 2609、まとめて読み取るアクションは 2610 で加わりました。

- **環境変数を取得する**（Retrieve environment variable）：Power Platform の環境変数を1つ読み取ります。
  <span class="tested"><b>試した設定：</b>環境に最初からある環境変数を1つ選択</span>
  <span class="tested"><b>結果：</b>値の False が返った。</span>
  {% include shot.html file="features/power-automate-environment/04-get-environment-variable.webp" alt="「環境変数を取得する(1件)」の設定画面" w="582" h="393" %}
- **環境変数を取得する**（Retrieve environment variables）：環境変数をまとめて読み取ります。日本語の表示名は1つ用のアクションと同じです。一部が失敗しても、取れた分だけ受け取る設定があります。
  <span class="tested"><b>試した設定：</b>環境に最初からある環境変数を2つ選択</span>
  <span class="tested"><b>結果：</b>2つの値が、1つのカスタム オブジェクトで返った。</span>
  {% include shot.html file="features/power-automate-environment/03-get-environment-variables.webp" alt="「環境変数を取得する(複数)」の設定画面" w="582" h="393" %}
- **Get environment metadata**：今の環境の ID と名前を取得します。
  <span class="tested"><b>試した設定：</b>設定なし</span>
  <span class="tested"><b>結果：</b>環境の ID と名前が、テキストで返った。</span>
  {% include shot.html file="features/power-automate-environment/01-get-environment-metadata.webp" alt="「Get environment metadata」の設定画面" w="582" h="393" %}
- **Get flow metadata**：今のフローの名前と ID、実行中のサブフロー名、実行 ID を取得します。通知やログに実行の情報を残すときに便利です。
  <span class="tested"><b>試した設定：</b>設定なし</span>
  <span class="tested"><b>結果：</b>フローの名前 `無題` と、フローの ID、実行の ID が返った。保存していないフローでも ID が入る。</span>
  {% include shot.html file="features/power-automate-environment/02-get-flow-metadata.webp" alt="「Get flow metadata」の設定画面" w="582" h="425" %}

Windows の環境変数を扱うアクションは、[システムの記事]({{ '/features/pad-actions-system/' | relative_url }})にあります。名前が似ているので、取り違えに注意してください。

## 関連するレシピ

- [パスワードをフローに書かずに Web にサインインする]({{ '/recipes/web-login/' | relative_url }})

## 関連するエラー

- [資格情報の取得に失敗しました]({{ '/errors/credential-get-failed/' | relative_url }})
