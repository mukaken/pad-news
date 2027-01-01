---
layout: post
title: "PAD actions: AI Builder, local LLM, and cognitive services"
date: 2026-12-24 11:57:00 +0900
group: actions
categories: [features]
summary: "Covers 29 actions that use AI to write and translate text, read documents, analyze images, and more, plus the action that calls a local LLM."
sources:
  - title: "AI Builder actions (preview) (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/aibuilder"
  - title: "Google cognitive actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/googlecognitive"
  - title: "IBM cognitive actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/ibmcognitive"
  - title: "Microsoft cognitive actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/microsoftcognitive"
  - title: "Cognitive actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/cognitive"
  - title: "Power Automate for desktop 2606 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2606"
  - title: "Bing Search APIs retiring on August 11, 2025 (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/lifecycle/announcements/bing-search-api-retirement"
  - title: "What's new in Azure Vision in Foundry Tools (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/whats-new"
  - title: "End of Watson Language Translator (IBM)"
    url: "https://cloud.ibm.com/docs/apis/language-translator"
  - title: "End of Watson Visual Recognition (IBM)"
    url: "https://watson-developer-cloud.github.io/python-sdk/v5.0.2/apis/ibm_watson.visual_recognition_v3.html"
  - title: "End of Watson Document Conversion (IBM Watson blog)"
    url: "https://medium.com/ibm-watson/saying-farewell-to-watson-retrieve-and-rank-and-document-conversion-bff702058f35"
  - title: "List of discontinued features (end date of Tone Analyzer) (BMC)"
    url: "https://docs.helixops.ai/bin/Service-Management/Employee-Digital-Workplace/BMC-Helix-Virtual-Agent/hva253/Release-notes-and-notices/Deprecated-and-discontinued-features"
  - title: "End of AI Builder credits (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/ai-builder/endofaibcredits"
  - title: "Power Automate for desktop 2609 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2609"
---

If you're building something new, AI Builder and a local LLM are the options to consider. The three cognitive groups have been around for a long time, and many of the services they connect to have ended. Assume that the IBM group, and Spell check and the three text actions in the Microsoft group, no longer work. We found no notice that the Google services are ending.

For everyday uses, see [AI and PAD examples]({{ '/en/examples/' | relative_url }}).

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it. The three text actions in "Microsoft Cognitive" have no image.

## AI Builder (preview)

{% include plan-line.html plan="paid" text="It also uses credits." %}

You need an organization premium account, and an administrator has to enable Copilot. The actions consume credits according to how much you use them. On November 1, 2026, AI Builder credit add-ons reached end of life, and new premium licenses no longer include AI Builder credits. Credits you already have can be used until your contract ends. If you have none, you need Copilot credits. Without either, the actions don't work. All of these actions are in preview and aren't meant for production use. Their functionality might be restricted.

- **Create text with GPT (preview)**: Generates text from the instructions you write. You get an error unless you place a message or an input dialog after it so that a person can review the result. You have to apply before you can use this action.
  {% include shot.html file="features/ai-builder/01-create-text-with-gpt.webp" alt="Settings dialog of the Create text with GPT (preview) action, in Japanese" w="582" h="411" %}
- **Analyze text sentiment (preview)**: Determines whether text is positive or negative.
  {% include shot.html file="features/ai-builder/02-analyze-text-sentiment.webp" alt="Settings dialog of the Analyze text sentiment (preview) action, in Japanese" w="582" h="393" %}
- **Detect language of text (preview)**: Identifies the language that text is written in.
  {% include shot.html file="features/ai-builder/03-detect-language-of-text.webp" alt="Settings dialog of the Detect language of text (preview) action, in Japanese" w="582" h="393" %}
- **Translate text (preview)**: Translates text into the language you specify.
  {% include shot.html file="features/ai-builder/04-translate-text.webp" alt="Settings dialog of the Translate text (preview) action, in Japanese" w="582" h="418" %}
- **Extract standard entities (preview)**: Extracts information from text, based on the types that AI Builder defines. Added in 2611.
  {% include shot.html file="features/ai-builder/06-extract-standard-entities.webp" alt="Settings dialog of the Extract standard entities (preview) action, in Japanese" w="582" h="393" %}
- **Process documents (preview)**: Reads the fields you need from a document, using a document processing model created in AI Builder. Convert the document to Base64 before you pass it. Added in 2611.
  {% include shot.html file="features/ai-builder/05-process-documents.webp" alt="Settings dialog of the Process documents (preview) action, in Japanese" w="582" h="393" %}
- **Recognize text in image or document (preview)**: Reads the text in an image or document. Convert the file to Base64 before you pass it. Added in 2611.
  {% include shot.html file="features/ai-builder/07-recognize-text-in-image-or-document.webp" alt="Settings dialog of the Recognize text in image or document (preview) action, in Japanese" w="582" h="393" %}

## Local LLM (an action not yet in the official reference)

{% include plan-line.html plan="unclear" text="Not in the official list yet, so we couldn't confirm the terms." %}

- **Invoke Local LLM**: Sends instructions and files to a server that's compatible with the OpenAI chat completions API. Models you run with Ollama are one example of what you can use. If you connect to a server outside your company, the instructions and files leave the company too, so check the endpoint. Added in 2606.
  {% include shot.html file="features/llm/01-invoke-llm.webp" alt="Settings dialog of the Invoke Local LLM action, in Japanese" w="582" h="659" %}

## Microsoft Cognitive

{% include plan-line.html plan="free" text="You need an Azure key separately." %}

You need an Azure subscription key. According to the official notice, Text Analytics v2, which the three actions "Detect language", "Key phrases", and "Sentiment" use, was discontinued on February 29, 2024, and these actions stop working too. Versions 1.0 to 3.1 of Computer Vision, which the four image actions use, were also retired on September 13, 2026. The official documentation doesn't say which version PAD uses, so test whether the actions work before you rely on them.

- **Spell check**: Checks text for spelling mistakes. The service it connects to, Bing Spell Check, is no longer available because the Bing Search APIs were retired (August 11, 2025).
  {% include shot.html file="features/microsoft-cognitive-bing-spell-check/01-spell-check.webp" alt="Settings dialog of the Spell check action, in Japanese" w="582" h="465" %}
- **Analyze image**: Identifies the features and categories of an image.
  {% include shot.html file="features/microsoft-cognitive-computer-vision/01-analyze-image.webp" alt="Settings dialog of the Analyze image action, in Japanese" w="582" h="606" %}
- **Describe image**: Creates a description of an image.
  {% include shot.html file="features/microsoft-cognitive-computer-vision/02-describe-image.webp" alt="Settings dialog of the Describe image action, in Japanese" w="582" h="512" %}
- **OCR**: Reads the text in an image.
  {% include shot.html file="features/microsoft-cognitive-computer-vision/03-ocr.webp" alt="Settings dialog of the OCR action, in Japanese" w="582" h="559" %}
- **Tag image**: Returns tags for what appears in an image.
  {% include shot.html file="features/microsoft-cognitive-computer-vision/04-tag-image.webp" alt="Settings dialog of the Tag image action, in Japanese" w="582" h="465" %}
- **Detect language**: Identifies the language of text.
- **Key phrases**: Extracts the important phrases from text.
- **Sentiment**: Returns the sentiment of text as a score.

## Google Cognitive

{% include plan-line.html plan="free" text="You need a Google Cloud key separately." %}

You need a Google Cloud API key. Results are returned as JSON.

- **Analyze sentiment**: Analyzes the sentiment of text.
  {% include shot.html file="features/google-cognitive-natural-language/01-analyze-sentiment.webp" alt="Settings dialog of the Analyze sentiment action, in Japanese" w="582" h="512" %}
- **Analyze entities**: Finds names of people, places, and so on in text.
  {% include shot.html file="features/google-cognitive-natural-language/02-analyze-entities.webp" alt="Settings dialog of the Analyze entities action, in Japanese" w="582" h="512" %}
- **Analyze syntax**: Analyzes the grammatical structure of text.
  {% include shot.html file="features/google-cognitive-natural-language/03-analyze-syntax.webp" alt="Settings dialog of the Analyze syntax action, in Japanese" w="582" h="512" %}
- **Label detection**: Identifies what appears in an image.
  {% include shot.html file="features/google-cognitive-vision/01-label-detection.webp" alt="Settings dialog of the Label detection action, in Japanese" w="582" h="417" %}
- **Landmark detection**: Finds famous places and buildings in an image.
  {% include shot.html file="features/google-cognitive-vision/02-landmark-detection.webp" alt="Settings dialog of the Landmark detection action, in Japanese" w="582" h="417" %}
- **Text Detection**: Reads the text in an image.
  {% include shot.html file="features/google-cognitive-vision/03-text-detection.webp" alt="Settings dialog of the Text Detection action, in Japanese" w="582" h="417" %}
- **Logo detection**: Finds logos of companies and the like in an image.
  {% include shot.html file="features/google-cognitive-vision/04-logo-detection.webp" alt="Settings dialog of the Logo detection action, in Japanese" w="582" h="417" %}
- **Image properties detection**: Analyzes properties of an image, such as its main colors.
  {% include shot.html file="features/google-cognitive-vision/06-image-properties-detection.webp" alt="Settings dialog of the Image properties detection action, in Japanese" w="582" h="417" %}
- **Safe search detection**: Checks whether an image contains inappropriate content.
  {% include shot.html file="features/google-cognitive-vision/05-safe-search-detection.webp" alt="Settings dialog of the Safe search detection action, in Japanese" w="582" h="417" %}

## IBM Cognitive

This group uses IBM Cloud services, but the services it connects to have been discontinued. Translation and language identification (Language Translator) ended on December 10, 2024, image classification (Visual Recognition) on December 1, 2021, and document conversion (Document Conversion) on October 3, 2018. For tone analysis (Tone Analyzer), documentation from another company that integrated with it gives February 24, 2023 as the last day. The names still appear in the app's list.

- **Convert document**: Converts PDF and Word documents to HTML, text, and other formats.
  {% include shot.html file="features/ibm-cognitive-document-conversion/01-convert-document.webp" alt="Settings dialog of the Convert document action, in Japanese" w="582" h="606" %}
- **Translate**: Translates text.
  {% include shot.html file="features/ibm-cognitive-language-translator/01-translate.webp" alt="Settings dialog of the Translate action, in Japanese" w="582" h="606" %}
- **Identify language**: Identifies the language of text.
  {% include shot.html file="features/ibm-cognitive-language-translator/02-identify-language.webp" alt="Settings dialog of the Identify language action, in Japanese" w="582" h="559" %}
- **Analyze tone**: Analyzes the emotion and tone of text.
  {% include shot.html file="features/ibm-cognitive-tone-analyzer/01-analyze-tone.webp" alt="Settings dialog of the Analyze tone action, in Japanese" w="582" h="700" %}
- **Classify Image**: Classifies the content of an image.
  {% include shot.html file="features/ibm-cognitive-visual-recognition/01-classify-image.webp" alt="Settings dialog of the Classify Image action, in Japanese" w="582" h="747" %}

The Learn table of contents also has a page called "Cognitive actions overview", but it only points to the three groups above and contains no actions.
