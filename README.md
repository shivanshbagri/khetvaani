# Khetvaani Technologies

[![Field note tests](https://github.com/shivanshbagri/khetvaani/actions/workflows/field-note.yml/badge.svg)](https://github.com/shivanshbagri/khetvaani/actions/workflows/field-note.yml)

**Farm robotics and multilingual AI for Indian agriculture**

[Website](https://www.khetvaani.in/) · [90-second presentation](https://www.khetvaani.in/#journey) · [हिंदी में देखें](https://www.khetvaani.in/hi/#journey) · [Field note demo](demo/field-note.html)

## Try OURROS AI · Online test

[Open in browser](https://ourras-ai.sani-bagri-1052.chatgpt.site/chat) · [Android APK and installation](https://www.khetvaani.in/ourros-ai/) · [हिंदी गाइड](docs/ourros-hi.md)

**Try asking** “My rice leaves are turning yellow in one corner of the field. What should I record before I speak to an agronomist?” Type or dictate your question, review it and optionally attach a crop photo.

| Device | How to start |
| --- | --- |
| Android 8+ | Use the browser or get the test APK from Khetvaani. The download page lists the current version and SHA-256 checksum. |
| iPhone or iPad | Open the browser app in Safari and choose Share → Add to Home Screen. |
| Desktop | Use the browser directly or choose Install in Chrome if available. |

**Before sending** · Internet and location access are required. Chats are saved on your phone. The service receives your question, recent conversation, location and any photo you select. Voice input may send audio online. Leave out personal details and verify advice with a local expert. Market listings are currently unavailable.

For an offline exercise, [compare two sample readings](#try-a-field-comparison). For the classification prototype described as OURRAS AI, see the [technical notes](docs/ideation.md).

## Where the idea came from

> बारिश तो पूरे खेत में हुई थी, फिर किस तरफ़ की मिट्टी पहले जाँचूँ?  
> It rained across the whole field. Which side should I check first?

This example captures a problem that came up in conversations with local farmers. Walking every row takes time. Two plots can receive the same rain and still dry at different rates. A single reading at the farm gate can hide the difference.

Shivansh Bagri and Soham Kanaujia started Khetvaani to explore a practical sequence. Sample several locations, explain the differences in the grower’s language and let the grower decide where to inspect. At harvest, help smaller lots reach buyers who need a larger order.

## Try a field comparison

![The multilingual field note tool with synthetic moisture readings of 62 and 37](docs/demo.png)

Download [field-note.html](https://github.com/shivanshbagri/khetvaani/raw/refs/heads/main/demo/field-note.html) and open the file in a browser. It runs locally. Choose English, हिंदी, भोजपुरी or Hinglish. Change either sample reading, add a note and copy the result.

The two starting values, 62 and 37, are illustrative index points. The eastern plot reads 25 points lower. The demo shows a difference and records observations. It cannot determine irrigation needs. No account, live farm data, sensor or AI service is connected.

Typing works offline. Dictation is optional, depends on browser language support and may send audio to the browser’s speech service after confirmation. The demo has no database. Copied notes remain on the device clipboard.

<details>
<summary><strong>Run the field note tests</strong></summary>

From the repository root with Node.js 24 installed, run

```sh
node tests/field-note.test.mjs
```

The [test suite](tests/field-note.test.mjs) runs the demo’s inline JavaScript with simulated browser APIs. It checks both plot directions, equal readings, invalid input, four languages, clipboard failures and delayed callbacks. No packages, microphone or account are needed.

For a manual browser check, enter 0 and 100, then switch to Hindi. The note should show **अंतर 100**. Clear either input and confirm that copying is disabled. Reset should restore 62 and 37. Actual microphone support and clipboard permissions depend on the browser.

</details>

## Field Rover · Soil sampling and seed placement

[![Field Rover soil probe concept](demo/rover/soil.webp)](https://www.khetvaani.in/#rover)

[Watch on the website](https://www.khetvaani.in/#rover) · [Soil clip](demo/rover/soil.mp4) · [Seed clip](demo/rover/seed.mp4) · [Website player source](demo/rover/rover.js)

For offline playback, download and unzip the repository, then open `demo/rover/index.html`. The bilingual player uses native controls and waits for you to press play. The two animations illustrate a proposed workflow, not field trials. The original website player in `rover.js` switches between the same clips on the company site.


## From soil to sale

[Follow the tomato crop in English and Hindi](docs/tomato.md) · What happens if the second grower can only deliver on Saturday?

| Stage | What the farmer could do | Current status |
| --- | --- | --- |
| [Field Rover](https://www.khetvaani.in/#rover) | Compare soil readings by location and check a plot before a seed placement task. | Concept animation |
| [OURRAS AI](https://www.khetvaani.in/#ourras) | Ask about a crop symptom in familiar words and prepare a note for an expert. | Local prototype with four core language options |
| [Marketplace](https://www.khetvaani.in/#market) | Combine two compatible lots of tomatoes, 300 kg and 200 kg, to meet a 500 kg request. | Illustrative order in the presentation |

For the complete 12-step story, open [From soil to sale](https://www.khetvaani.in/#journey) and choose **Expand**. The example farm, readings and order illustrate the idea. No commercial service or pricing is implied.

[Read the design decisions and technology stack](docs/ideation.md) · [Shivansh’s GitHub](https://github.com/shivanshbagri) · [Founders](https://www.khetvaani.in/founders/) · [Company LinkedIn](https://www.linkedin.com/company/khetvaani-technologies/)
