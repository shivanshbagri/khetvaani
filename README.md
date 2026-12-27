# Khetvaani Technologies

**Farm robotics and multilingual AI for Indian agriculture**

[Website](https://www.khetvaani.in/) · [90-second presentation](https://www.khetvaani.in/#journey) · [हिंदी में देखें](https://www.khetvaani.in/hi/#journey) · [Field note demo](demo/field-note.html)

## OURROS AI · Android test

[Download the test APK](https://www.khetvaani.in/ourros-ai/) · Android 8+ · इंटरनेट और लोकेशन ज़रूरी हैं।

Tap the microphone to dictate, review the text and send. Ask about irrigation or crop symptoms in your own language and optionally attach a crop photo. This test build uses online AI services. Avoid sharing personal details and verify advice before acting. Market listings are currently unavailable.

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

## From soil to sale

| Stage | What the farmer could do | Current status |
| --- | --- | --- |
| [Field Rover](https://www.khetvaani.in/#rover) | Compare soil readings by location and check a plot before a seed placement task. | Concept animation |
| [OURRAS AI](https://www.khetvaani.in/#ourras) | Ask about a crop symptom in familiar words and prepare a note for an expert. | Local prototype with four core language options |
| [Marketplace](https://www.khetvaani.in/#market) | Combine two compatible lots of tomatoes, 300 kg and 200 kg, to meet a 500 kg request. | Illustrative order in the presentation |

For the complete 12-step story, open [From soil to sale](https://www.khetvaani.in/#journey) and choose **Expand**. The example farm, readings and order illustrate the idea. No commercial service or pricing is implied.

[Read the design decisions and technology stack](docs/ideation.md) · [Shivansh’s GitHub](https://github.com/shivanshbagri) · [Company LinkedIn](https://www.linkedin.com/company/khetvaani-technologies/)
