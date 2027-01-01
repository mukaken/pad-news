---
layout: post
title: "PADのアクション一覧　AI Builder・ローカル LLM・コグニティブ"
date: 2026-12-24 11:57:00 +0900
group: actions
categories: [features]
summary: "文章の作成や翻訳、文書の読み取り、画像の分析など、AI を使うアクション29個と、ローカル LLM の呼び出しを紹介します。"
sources:
  - title: "AI Builderのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/aibuilder"
  - title: "Google コグニティブのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/googlecognitive"
  - title: "IBM コグニティブのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/ibmcognitive"
  - title: "Microsoft コグニティブのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/microsoftcognitive"
  - title: "コグニティブ（概要）のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/cognitive"
  - title: "Power Automate for desktop 2606 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2606"
  - title: "Bing Search API の終了（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/lifecycle/announcements/bing-search-api-retirement"
  - title: "Computer Vision の更新情報（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/whats-new"
  - title: "Watson Language Translator の終了（IBM・英語）"
    url: "https://cloud.ibm.com/docs/apis/language-translator"
  - title: "Watson Visual Recognition の終了（IBM・英語）"
    url: "https://watson-developer-cloud.github.io/python-sdk/v5.0.2/apis/ibm_watson.visual_recognition_v3.html"
  - title: "Watson Document Conversion の終了（IBM Watson のブログ・英語）"
    url: "https://medium.com/ibm-watson/saying-farewell-to-watson-retrieve-and-rank-and-document-conversion-bff702058f35"
  - title: "廃止された機能の一覧（Tone Analyzer の終了日）（BMC・英語）"
    url: "https://docs.helixops.ai/bin/Service-Management/Employee-Digital-Workplace/BMC-Helix-Virtual-Agent/hva253/Release-notes-and-notices/Deprecated-and-discontinued-features"
  - title: "AI Builder クレジットの終了（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/ai-builder/endofaibcredits"
  - title: "Power Automate for desktop 2609 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2609"
---

新しく作るなら AI Builder かローカル LLM が候補です。コグニティブの3グループは以前からあるもので、つなぐ先のサービスの多くが終わっています。IBM のグループと、Microsoft の Spell Check と文章の3つは、もう使えないと考えてください。Google のサービスには、終了の案内は見つかりませんでした。

仕事での使い方は、[AIとPADの活用例]({{ '/examples/' | relative_url }})で紹介しています。

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。「Microsoft コグニティブ」の文章の3個には、画像がありません。

## AI Builder（プレビュー）

{% include plan-line.html plan="paid" text="使った分のクレジットも必要です。" %}

組織のプレミアムアカウントと、管理者による Copilot の有効化が必要です。使った分だけクレジットを消費します。AI Builder クレジットは、追加パックの提供が2026年11月1日で終わり、それより後のプレミアムのライセンスにも付かなくなりました。契約中の分は契約が終わるまで使えます。手持ちがなければ Copilot クレジットが必要で、どちらもないと動きません。どのアクションもプレビューで、本番の業務での利用は想定されていません。機能が制限されることもあります。

- **GPT でテキストを作成する (プレビュー)**（Create text with GPT (preview)）：指示を書いて文章を作らせます。後ろに、結果を人が確認するメッセージか入力ダイアログを置かないとエラーになります。利用には申し込みが必要です。
  {% include shot.html file="features/ai-builder/01-create-text-with-gpt.webp" alt="「GPT でテキストを作成する (プレビュー)」の設定画面" w="582" h="411" %}
- **テキスト センチメントを分析する (プレビュー)**（Analyze text sentiment (preview)）：文章が肯定的か否定的かを調べます。
  {% include shot.html file="features/ai-builder/02-analyze-text-sentiment.webp" alt="「テキスト センチメントを分析する (プレビュー)」の設定画面" w="582" h="393" %}
- **テキストの言語を検出する (プレビュー)**（Detect language of text (preview)）：何語で書かれた文章かを調べます。
  {% include shot.html file="features/ai-builder/03-detect-language-of-text.webp" alt="「テキストの言語を検出する (プレビュー)」の設定画面" w="582" h="393" %}
- **テキストを翻訳する (プレビュー)**（Translate text (preview)）：指定した言語に翻訳します。
  {% include shot.html file="features/ai-builder/04-translate-text.webp" alt="「テキストを翻訳する (プレビュー)」の設定画面" w="582" h="418" %}
- **標準エンティティを抽出する (プレビュー)**（Extract standard entities (preview)）：文章から、AI Builder が決めた種類の情報を取り出します。2611 で追加されました。
  {% include shot.html file="features/ai-builder/06-extract-standard-entities.webp" alt="「標準エンティティを抽出する (プレビュー)」の設定画面" w="582" h="393" %}
- **ドキュメントの処理 (プレビュー)**（Process documents (preview)）：AI Builder で作った文書処理モデルを使って、文書から必要な項目を読み取ります。文書は先に Base64 に変換して渡します。2611 で追加されました。
  {% include shot.html file="features/ai-builder/05-process-documents.webp" alt="「ドキュメントの処理 (プレビュー)」の設定画面" w="582" h="393" %}
- **画像やドキュメントのテキストを認識する (プレビュー)**（Recognize text in image or document (preview)）：画像や文書の文字を読み取ります。ファイルは先に Base64 に変換して渡します。2611 で追加されました。
  {% include shot.html file="features/ai-builder/07-recognize-text-in-image-or-document.webp" alt="「画像やドキュメントのテキストを認識する (プレビュー)」の設定画面" w="582" h="393" %}

## ローカル LLM（公式リファレンスにまだ載っていないアクション）

{% include plan-line.html plan="unclear" text="公式の一覧にまだ載っていないため、料金の条件を確かめられていません。" %}

- **Invoke Local LLM**：OpenAI のチャット補完 API と互換性のあるサーバーに、指示とファイルを送ります。Ollama で動かしているモデルなどが対象です。社外のサーバーを接続先にすると、指示とファイルも社外に出るので、接続先を確かめてください。2606 で追加されました。
  {% include shot.html file="features/llm/01-invoke-llm.webp" alt="「Invoke LLM」の設定画面" w="582" h="659" %}

## Microsoft コグニティブ（Microsoft Cognitive）

{% include plan-line.html plan="free" text="Azure のキーは別に必要です。" %}

Azure のサブスクリプションキーが必要です。公式の注意書きでは、「言語を検出します」「キー語句」「センチメント」の3つが使う Text Analytics v2 は、2024年2月29日で提供を終え、このアクションも動かなくなるとされています。画像の4つが使う Computer Vision も、1.0 から 3.1 までの版は2026年9月13日で終わりました。PAD がどの版を使っているかは公式に書かれていないので、動くかを試してから使ってください。

- **Spell Check**（Spell check）：文章のつづりの誤りを調べます。つなぐ先の Bing Spell Check は、Bing Search API の終了（2025年8月11日）で使えなくなっています。
  {% include shot.html file="features/microsoft-cognitive-bing-spell-check/01-spell-check.webp" alt="「Spell Check」の設定画面" w="582" h="465" %}
- **画像を分析します**（Analyze image）：画像の特徴やカテゴリーを調べます。
  {% include shot.html file="features/microsoft-cognitive-computer-vision/01-analyze-image.webp" alt="「画像を分析します」の設定画面" w="582" h="606" %}
- **画像を記述します**（Describe image）：画像の説明文を作ります。
  {% include shot.html file="features/microsoft-cognitive-computer-vision/02-describe-image.webp" alt="「画像を記述します」の設定画面" w="582" h="512" %}
- **OCR**：画像の文字を読み取ります。
  {% include shot.html file="features/microsoft-cognitive-computer-vision/03-ocr.webp" alt="「OCR」の設定画面" w="582" h="559" %}
- **画像をタグ付けします**（Tag image）：画像に写っているものをタグで返します。
  {% include shot.html file="features/microsoft-cognitive-computer-vision/04-tag-image.webp" alt="「画像をタグ付けします」の設定画面" w="582" h="465" %}
- **言語を検出します**（Detect language）：何語の文章かを調べます。
- **キー語句**（Key phrases）：文章から大事な語句を取り出します。
- **センチメント**（Sentiment）：文章の感情を点数で返します。

## Google コグニティブ（Google Cognitive）

{% include plan-line.html plan="free" text="Google Cloud のキーは別に必要です。" %}

Google Cloud の API キーが必要です。結果は JSON で返ります。

- **感情を分析します**（Analyze sentiment）：文章の感情を調べます。
  {% include shot.html file="features/google-cognitive-natural-language/01-analyze-sentiment.webp" alt="「感情を分析します」の設定画面" w="582" h="512" %}
- **エンティティ分析**（Analyze entities）：文章から人名や地名などを見つけます。
  {% include shot.html file="features/google-cognitive-natural-language/02-analyze-entities.webp" alt="「エンティティ分析」の設定画面" w="582" h="512" %}
- **構文を解析します**（Analyze syntax）：文章の文法の構造を調べます。
  {% include shot.html file="features/google-cognitive-natural-language/03-analyze-syntax.webp" alt="「構文を解析します」の設定画面" w="582" h="512" %}
- **ラベル検出**（Label detection）：画像に写っているものを調べます。
  {% include shot.html file="features/google-cognitive-vision/01-label-detection.webp" alt="「ラベル検出」の設定画面" w="582" h="417" %}
- **ランドマーク検出**（Landmark detection）：画像から有名な場所や建物を見つけます。
  {% include shot.html file="features/google-cognitive-vision/02-landmark-detection.webp" alt="「ランドマーク検出」の設定画面" w="582" h="417" %}
- **テキスト検出**（Text Detection）：画像の文字を読み取ります。
  {% include shot.html file="features/google-cognitive-vision/03-text-detection.webp" alt="「テキスト検出」の設定画面" w="582" h="417" %}
- **ロゴ検出**（Logo detection）：画像から企業などのロゴを見つけます。
  {% include shot.html file="features/google-cognitive-vision/04-logo-detection.webp" alt="「ロゴ検出」の設定画面" w="582" h="417" %}
- **画像プロパティの検出**（Image properties detection）：画像の主な色などの性質を調べます。
  {% include shot.html file="features/google-cognitive-vision/06-image-properties-detection.webp" alt="「画像プロパティの検出」の設定画面" w="582" h="417" %}
- **セーフ サーチ検出**（Safe search detection）：画像に不適切な内容がないかを調べます。
  {% include shot.html file="features/google-cognitive-vision/05-safe-search-detection.webp" alt="「セーフ サーチ検出」の設定画面" w="582" h="417" %}

## IBM コグニティブ（IBM Cognitive）

IBM Cloud のサービスを使うグループですが、つなぐ先のサービスは提供を終えています。翻訳と言語の特定（Language Translator）は2024年12月10日、画像の分類（Visual Recognition）は2021年12月1日、文書の変換（Document Conversion）は2018年10月3日に終わりました。トーンの分析（Tone Analyzer）も、連携していた他社の文書では2023年2月24日までとされています。アプリの一覧には名前が残っています。

- **文書を変換します**（Convert document）：PDF や Word の文書を、HTML や文字などに変えます。
  {% include shot.html file="features/ibm-cognitive-document-conversion/01-convert-document.webp" alt="「文書を変換します」の設定画面" w="582" h="606" %}
- **翻訳**（Translate）：文章を翻訳します。
  {% include shot.html file="features/ibm-cognitive-language-translator/01-translate.webp" alt="「翻訳」の設定画面" w="582" h="606" %}
- **言語を特定します**（Identify language）：何語の文章かを調べます。
  {% include shot.html file="features/ibm-cognitive-language-translator/02-identify-language.webp" alt="「言語を特定します」の設定画面" w="582" h="559" %}
- **トーンを分析します**（Analyze tone）：文章の感情や口調を調べます。
  {% include shot.html file="features/ibm-cognitive-tone-analyzer/01-analyze-tone.webp" alt="「トーンを分析します」の設定画面" w="582" h="700" %}
- **画像を分類します**（Classify Image）：画像の内容を分類します。
  {% include shot.html file="features/ibm-cognitive-visual-recognition/01-classify-image.webp" alt="「画像を分類します」の設定画面" w="582" h="747" %}

Learn の目次には「Cognitive actions overview」というページもありますが、上の3つのグループへの案内だけで、アクションはありません。
