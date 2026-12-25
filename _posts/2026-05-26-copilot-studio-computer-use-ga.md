---
layout: post
title: "Copilot Studio の Computer Use が一般提供に　PAD との使い分けを公式の説明から整理"
date: 2026-05-26 09:00:00 +0900
categories: [blog]
summary: "画面を見て操作する AI エージェント「コンピューター使用エージェント」が一般提供になりました。公式は、決まった作業は RPA のまま残し、変わりやすい画面を AI に任せる組み合わせをすすめています。"
sources:
  - title: "New and improved: Computer-using agents, a new workflows experience, and real-time voice experiences（Microsoft Copilot Blog・英語、2026年5月26日）"
    url: "https://www.microsoft.com/en-us/copilot/blog/copilot-studio/new-and-improved-computer-using-agents-a-new-workflows-experience-and-real-time-voice-experiences/"
  - title: "Computer-using agents now deliver more secure UI automation at scale（Microsoft Copilot Blog・英語、2026年2月24日）"
    url: "https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/computer-using-agents-now-deliver-more-secure-ui-automation-at-scale/"
  - title: "Automate web and desktop apps with computer use（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/computer-use"
  - title: "Configure where computer use runs（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/configure-where-computer-use-runs"
---

*日付は元の記事の公開日です。この記事は2026年12月25日にまとめました。*

Copilot Studio の**コンピューター使用エージェント**（computer-using agents）が、一般提供になりました。API のない Web サイトやデスクトップアプリを、AI が画面を見ながら操作する機能です。PAD の機能ではありませんが、できることが重なるので、公式の説明から関係を整理します。

## 公式がすすめる使い分け

2月の記事には、これまでの RPA を置き換えるのではなく、広げるものだと書かれています。

| 向いている場面 | 使うもの |
|---|---|
| 画面が変わらず、手順が決まっている | これまでの RPA（PAD） |
| 画面がよく変わる、配置が動く | コンピューター使用エージェント |
| 判断が複雑になる | コンピューター使用エージェント |

例として挙げられているのは、RPA はそのまま残し、入力画面が変わりやすい部分だけをエージェントに任せる形です。画面が変わるたびにセレクターを直す手間を減らせる、という説明です。

## 一般提供までに加わったもの

- **モデルの選択**：OpenAI と Anthropic のモデルから選べます。Anthropic のモデルを使うには、管理者が環境で外部モデルの利用を許可しておく必要があります。Claude Opus 4.6 など、試験的な提供（Experimental）のモデルもあります。
- **資格情報**：サイトやアプリの資格情報を、Power Platform の中か Azure Key Vault に保管できます。AI のモデルには渡らないとされています。
- **記録**：操作の手順と画面の画像を、あとから見返せます。Microsoft Purview に監査ログを送れます。
- **動かす場所**：自分のマシンのほかに、管理された Cloud PC のまとまり（Cloud PC プール）も使えます。ただし、Cloud PC プールは12月25日の時点でもプレビューです。自分のマシンを使うには、PAD 2.61.132.25266 以降を入れ、Web を操作するならブラウザー拡張機能も入れます。そのうえで、マシンを Power Automate に登録し、マシンの設定でコンピューターの使用をオンにします。
- **ワークフローへの組み込み**：複数の手順のワークフローの中に入れる機能は、プレビューです。

2月の記事では、米国の Copilot Studio 環境が対象とされていました。今の公式ドキュメントには、使える地域の記載が見つかりませんでした。日本の環境で使うときは、自分の環境で選べるかを先に確かめてください。

## 費用の考え方が PAD と違う

公式ドキュメント（12月4日更新）によると、費用は**操作の手順ごと**に Copilot クレジットで計算されます。

- 標準のモデル：1手順につき 5 クレジット
- プレミアムのモデル：1手順につき 15 クレジット

1つの手順に、クリックや入力がいくつか含まれることもあります。毎日たくさん繰り返す決まった作業では、費用の見積もりを先にしておくと安心です。

## PAD にも似た機能が来る予定

ロードマップには、PAD のアクションとして Computer Use を使う計画が載っています。Copilot Studio のものとは、次の点が違います。

| | Copilot Studio | PAD のアクション（計画） |
|---|---|---|
| 状態（12月25日） | 一般提供 | 2027年1月にプレビュー予定 |
| 使う場所 | エージェントとワークフロー | デスクトップフローの中 |
| モデル | 用意されたものから選ぶ | 自分で用意してつなぐ |
| 費用 | Copilot クレジット | 追加のライセンスは不要。モデルの利用料は自分で負担 |

PAD の側の詳しい内容は、[2027年1月にプレビュー予定の AI 機能]({{ '/2026/12/25/pad-roadmap-ai-2027/' | relative_url }})にまとめています。
