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

## 暗号化（Cryptography）

暗号化は AES、ハッシュは SHA256、SHA384、SHA512 に対応しています。元に戻すときは、暗号化したときと同じキー、文字コード、キーの長さなどが必要です。ソルトや初期化ベクトルを使ったときは、出力された値も元に戻すのに使うので、保存しておきます。キーを設定画面に直接入力したときは、その PC でしか使えません。別の PC でフローを開いたら、入れ直してください。

- **AES でテキストを暗号化**（Encrypt text with AES）：文字を暗号化します。
  {% include shot.html file="features/cryptography/01-encrypt-text-with-aes.webp" alt="「AES でテキストを暗号化」の設定画面" w="582" h="417" %}
- **AES でテキストを解読する**（Decrypt text with AES）：暗号化した文字を元に戻します。
  {% include shot.html file="features/cryptography/02-decrypt-text-with-aes.webp" alt="「AES でテキストを解読する」の設定画面" w="582" h="417" %}
- **AES でファイルから暗号化**（Encrypt from file with AES）：テキストファイルの中身を、暗号化した文字に変えます。
  {% include shot.html file="features/cryptography/03-encrypt-from-file-with-aes.webp" alt="「AES でファイルから暗号化」の設定画面" w="582" h="417" %}
- **AES でファイルに解読する**（Decrypt to file with AES）：暗号化した文字を元に戻し、ファイルに保存します。
  {% include shot.html file="features/cryptography/04-decrypt-to-file-with-aes.webp" alt="「AES でファイルに解読する」の設定画面" w="582" h="512" %}
- **テキストをハッシュ化します**（Hash text）：文字のハッシュ値を求めます。
  {% include shot.html file="features/cryptography/05-hash-text.webp" alt="「テキストをハッシュ化します」の設定画面" w="582" h="393" %}
- **ファイルをハッシュ化します**（Hash from file）：ファイルのハッシュ値を求めます。中身が変わっていないかの確認に使えます。
  {% include shot.html file="features/cryptography/06-hash-from-file.webp" alt="「ファイルをハッシュ化します」の設定画面" w="582" h="393" %}
- **キーを使ってテキストをハッシュ化**（Hash text with key）：キー付きのハッシュ値（HMAC）を文字から求めます。
  {% include shot.html file="features/cryptography/07-hash-text-with-key.webp" alt="「キーを使ってテキストをハッシュ化」の設定画面" w="582" h="429" %}
- **キーを使ってファイルをハッシュ化**（Hash from file with key）：キー付きのハッシュ値（HMAC）をファイルから求めます。
  {% include shot.html file="features/cryptography/08-hash-from-file-with-key.webp" alt="「キーを使ってファイルをハッシュ化」の設定画面" w="582" h="429" %}

## PGP 暗号化（PGP Cryptography）

2607 で加わったグループです。

- **Encrypt file with PGP**：相手の公開キーでファイルを暗号化します。暗号の方式は AES-256 が既定です。
  {% include shot.html file="features/pgp-cryptography/02-encrypt-file-with-pgp.webp" alt="「Encrypt file with PGP」の設定画面" w="582" h="535" %}
- **Decrypt file with PGP**：自分の秘密キーとパスフレーズで、暗号化されたファイルを元に戻します。
  {% include shot.html file="features/pgp-cryptography/01-decrypt-file-with-pgp.webp" alt="「Decrypt file with PGP」の設定画面" w="582" h="440" %}

## 資格情報

- **認証情報の取得**（Get credential）：Power Automate ポータルで作った資格情報から、ユーザー名とパスワードを取り出します。フローを実行するユーザーごとに使う資格情報を切り替える「ユーザーマッピング」も選べます（2.71 以降）。中身は CyberArk か Azure Key Vault に置きます。実行のときにだけ取り出され、ログには残りません。選べるのは、デスクトップフローで使う資格情報として作ったものだけです。フローを動かす PC は、コンソールやデザイナーから動かすときも、マシンとして登録しておく必要があります。
  {% include shot.html file="features/power-automate-secret-variables/01-get-credential.webp" alt="「認証情報の取得」の設定画面" w="582" h="393" %}

- **CyberArk からパスワードを取得**（Get password from CyberArk）：CyberArk のサーバーに直接問い合わせて、パスワードを取り出します。CyberArk の Central Credential Provider の Web サービスを使います。NTLM 認証には対応していません。
  {% include shot.html file="features/cyberark/01-get-password-from-cyberark.webp" alt="「CyberArk からパスワードを取得」の設定画面" w="582" h="700" %}

## Power Automate 環境（Power Automate environment）

新しいグループなので、使えるバージョンに注意してください。1つ読み取るアクションは 2602、環境とフローの情報を取るアクションは 2609、まとめて読み取るアクションは 2610 で加わりました。

- **環境変数を取得する**（Retrieve environment variable）：Power Platform の環境変数を1つ読み取ります。
  {% include shot.html file="features/power-automate-environment/04-get-environment-variable.webp" alt="「環境変数を取得する(1件)」の設定画面" w="582" h="393" %}
- **環境変数を取得する**（Retrieve environment variables）：環境変数をまとめて読み取ります。日本語の表示名は1つ用のアクションと同じです。一部が失敗しても、取れた分だけ受け取る設定があります。
  {% include shot.html file="features/power-automate-environment/03-get-environment-variables.webp" alt="「環境変数を取得する(複数)」の設定画面" w="582" h="393" %}
- **Get environment metadata**：今の環境の ID と名前を取得します。
  {% include shot.html file="features/power-automate-environment/01-get-environment-metadata.webp" alt="「Get environment metadata」の設定画面" w="582" h="393" %}
- **Get flow metadata**：今のフローの名前と ID、実行中のサブフロー名、実行 ID を取得します。通知やログに実行の情報を残すときに便利です。
  {% include shot.html file="features/power-automate-environment/02-get-flow-metadata.webp" alt="「Get flow metadata」の設定画面" w="582" h="425" %}

Windows の環境変数を扱うアクションは、[システムの記事]({{ '/features/pad-actions-system/' | relative_url }})にあります。名前が似ているので、取り違えに注意してください。
