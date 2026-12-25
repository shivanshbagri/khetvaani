# Khetvaani · Ideation and engineering

**Khet** means field. **Vaani** means voice. We want a farmer to be able to ask a question in the language used at home and decide what to check in the field.

## What shaped the idea

In informal conversations with local farmers, three questions guided the design.

1. **Which corner of a large field should I visit first?** A map could show moisture readings by location. Weather, recent irrigation and a physical check would help explain the difference. Testing for nutrient gaps and soil impurities needs separate measurements.
2. **What can I do when labour is scarce?** A rover could help with repeated inspections and, eventually, seed placement. A farmer would review the area and approve work in the app. A remote owner could follow changes through field notes and photos.
3. **How can a smaller harvest reach a bulk buyer?** Growers could list quantity, grade, date and pickup location. Several growers could fulfil one request after each reviews the price and terms.

Affordability matters at each step. An app-only option, equipment rental and local servicing are ideas to evaluate with growers. Actual costs and benefits need field trials.

## An example from OURRAS AI

> हमार धान के पत्ता पियर हो गइल बा।  
> The leaves on my rice plants are turning yellow.

The prototype asks which leaves changed first and whether the change affects a few plants or the whole field. The farmer can record the crop, growth stage and observations for an expert. A symptom alone cannot establish the cause.

## Technology stack

| Component | Implementation and limits |
| --- | --- |
| Public field note demo | A single HTML file with CSS and JavaScript. No dependencies. Users can enter sample values and type notes. Speech input is optional. |
| OURRAS offline prototype | Python and scikit-learn train a linear classifier on word and character patterns. JavaScript can run the classifier locally. Explicit rules help select prepared responses across 12 topics. |
| Language interface | Hindi, Bhojpuri, Hinglish and English. Speech recognition depends on the device and browser. |
| Optional local conversation | A Python service can talk to Qwen through Ollama. This configuration requires a separate model download. |
| Rover and marketplace | Public illustrations of the proposed workflow. Physical deployment and purchase transactions are outside this demo. |

This repository contains the field note example and the public product overview. The OURRAS application, model weights and private development files are separate.

## What to test next

- Compare readings against manual checks at the same location and time.
- Test whether farmers can explain the next step in their own words after hearing a prompt.
- Record how long an inspection takes, including travel, setup and follow-up.
- Check how often a joint order meets quantity, grade and pickup requirements.

[English presentation](https://www.khetvaani.in/#journey) · [हिंदी प्रस्तुति](https://www.khetvaani.in/hi/#journey) · [About the founders](https://www.khetvaani.in/founders/)
