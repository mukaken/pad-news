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
---

パスワードや秘密のデータを、フローの中に直接書かずに扱うためのグループです。

## 暗号化（Cryptography）

暗号化は AES、ハッシュは SHA256、SHA384、SHA512 に対応しています。元に戻すときは、暗号化したときと同じキー、文字コード、キーの長さなどが必要です。

- **AES でテキストを暗号化**（Encrypt text with AES）：文字を暗号化します。
- **AES でテキストを解読する**（Decrypt text with AES）：暗号化した文字を元に戻します。
- **AES でファイルから暗号化**（Encrypt from file with AES）：テキストファイルの中身を、暗号化した文字に変えます。
- **AES でファイルに解読する**（Decrypt to file with AES）：暗号化した文字を元に戻し、ファイルに保存します。
- **テキストをハッシュ化します**（Hash text）：文字のハッシュ値を求めます。
- **ファイルをハッシュ化します**（Hash from file）：ファイルのハッシュ値を求めます。中身が変わっていないかの確認に使えます。
- **キーを使ってテキストをハッシュ化**（Hash text with key）：キー付きのハッシュ値（HMAC）を文字から求めます。
- **キーを使ってファイルをハッシュ化**（Hash from file with key）：キー付きのハッシュ値（HMAC）をファイルから求めます。

## PGP 暗号化（PGP Cryptography）

2607 で加わったグループです。

- **Encrypt file with PGP**：相手の公開キーでファイルを暗号化します。暗号の方式は AES-256 が既定です。
- **Decrypt file with PGP**：自分の秘密キーとパスフレーズで、暗号化されたファイルを元に戻します。

## 資格情報

- **認証情報の取得**（Get credential）：Power Automate ポータルで作った資格情報から、ユーザー名とパスワードを取り出します。中身は CyberArk か Azure Key Vault に置きます。実行のときにだけ取り出され、ログには残りません。

- **CyberArk からパスワードを取得**（Get password from CyberArk）：CyberArk のサーバーに直接問い合わせて、パスワードを取り出します。

## Power Automate 環境（Power Automate environment）

- **環境変数を取得する**（Retrieve environment variable）：Power Platform の環境変数を1つ読み取ります。
- **環境変数を取得する**（Retrieve environment variables）：環境変数をまとめて読み取ります。日本語の表示名は1つ用のアクションと同じです。一部が失敗しても、取れた分だけ受け取る設定があります。
- **Get environment metadata**：今の環境の ID と名前を取得します。
- **Get flow metadata**：今のフローの名前と ID、実行中のサブフロー名、実行 ID を取得します。通知やログに実行の情報を残すときに便利です。

Windows の環境変数を扱うアクションは、[システムの記事]({{ '/features/pad-actions-system/' | relative_url }})にあります。名前が似ているので、取り違えに注意してください。
