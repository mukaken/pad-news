---
layout: post
title: "SSL の信頼関係とプロキシ（407）のエラー"
date: 2026-12-25 16:29:00 +0900
group: web
categories: [errors]
summary: "会社のネットワークで起きやすい2つのエラーです。証明書の確認と、プロキシの設定を分けて考えます。"
messages:
  - "ネットワーク内のプロキシ サーバーが認証を必要としています。ネットワーク管理者に問い合わせてください。"
  - "The underlying connection was closed: Could not establish trust relationship for the SSL/TLS secure channel."
  - "407 Proxy Authentication Required"
sources:
  - title: "SSL/TLS の信頼関係を確立できない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/could-not-establish-trust-relationship-ssl-tls-secure-channel"
  - title: "PAD の管理者向けの設定（ガバナンス）（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/governance"
  - title: "プロキシの設定（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/proxy-settings"
  - title: "Web サービスの呼び出しでプロキシ認証エラーになる（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invoke-web-service-proxy-authentication-error"
---

ブラウザーでは開けるのに、PAD の「Web サービスを呼び出します」では失敗する。会社のネットワークで起きやすい形です。直すには管理者の力が要ることが多いので、エラーの文をそのまま伝えられるように控えておきます。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- ネットワーク内のプロキシ サーバーが認証を必要としています。ネットワーク管理者に問い合わせてください。

公式ページに載っている英語の文です。

- `The underlying connection was closed: Could not establish trust relationship for the SSL/TLS secure channel.`
- `407 Proxy Authentication Required`

## SSL/TLS のエラーのとき

1. **証明書が取り消されている、確認できない。** PAD は証明書が有効かを調べます。証明書の失効リストに会社のネットワークから届かないと、正しい相手でもエラーになることがあります。会社が確認を厳しくしている（`CertificateRevocationCheck` が 2）ときに起きやすくなります。〔[公式1](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/could-not-establish-trust-relationship-ssl-tls-secure-channel)・[公式2](https://learn.microsoft.com/en-us/power-automate/desktop-flows/governance)〕
2. **通信を調べるソフトが入っている。** Fiddler のようなソフトが、独自の証明書を入れていることがあります。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/could-not-establish-trust-relationship-ssl-tls-secure-channel)〕 自分で入れたものなら、止めて試します。〔補足〕
3. **管理者が確認の強さを変える。** レジストリの `CertificateRevocationCheck` で、どこまで調べるかを決められます。守りを弱める設定なので、自分で変えずに管理者に相談します。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/governance)・補足〕

「信頼されていない証明書を受け入れます」をオンにすると通ることがありますが、相手が本物かを確かめずにつなぐことになります。社内の決まった相手だけにします。〔補足〕

## 407（プロキシ）のエラーのとき

1. **プロキシの設定が PAD に入っていない。** 公式ページに、PAD のプロキシを設定する方法があります。設定ファイルは、画面、フローを動かすサービスなどの部品ごとに4つあり、同じ内容を4つとも入れます。レジストリでまとめて設定することもできます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/proxy-settings)〕
2. **ユーザー エージェントで止められている。** 「Web サービスを呼び出します」の「ユーザー エージェント」には、とても古い Firefox の名前が最初から入っています。これを嫌うプロキシがあります。管理者の了解をとったうえで、今の値を控えてから、この欄を空にして試します。それでも407が返るなら、控えた値に戻し、プロキシの設定を調べます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invoke-web-service-proxy-authentication-error)〕

## 関連するエラー

- [Web サービスを呼び出すことができませんでした]({{ '/errors/web-service-failed/' | relative_url }})
- [サインイン中にエラーが発生しました]({{ '/errors/sign-in-error/' | relative_url }})
- [Web からダウンロードできませんでした]({{ '/errors/web-download-failed/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　ブラウザーと HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})
- [PADの機能一覧　管理者向けの設定]({{ '/features/pad-features-admin/' | relative_url }})
