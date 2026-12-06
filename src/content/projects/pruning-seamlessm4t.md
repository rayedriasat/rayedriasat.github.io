---
title: Pruning SeamlessM4T
category: Model compression for speech translation
summary: Structured pruning, recovery and deployment of Meta's 1.8B-parameter SeamlessM4T v2, so that multilingual speech-to-speech translation runs on a 4 GB laptop GPU.
order: 2
year: 'Apr 2026 – Jun 2026'
context: CSE465 Machine Learning, North South University. Supervisor Dr. Nabeel Mohammed.
team: Team of three
role: Individual encoder-pruning study; in the team pipeline, the compression pipeline, final multilingual notebooks, local inference and the duplex web app.
evidence:
  - value: −39.7%
    label: parameters, 1.8055B to 1.0879B
  - value: 1.84×
    label: faster (real-time factor 0.2455 to 0.1336)
  - value: ~6.5 → ~2.1 GB
    label: VRAM, running on an RTX 3050 Laptop GPU
  - value: 72.6%
    label: of baseline ChrF retained (46.49 to 33.73)
evidenceNote: Team results from the final eight-phase pipeline, measured on eight directions between English and Bengali, Mandarin, Arabic and Hindi (25 FLEURS utterances each, 200 total). The measured trade-off is 39.7% fewer parameters and 1.84× faster inference, retaining 72.6% of baseline ChrF.
stack: [Python, PyTorch, Hugging Face Transformers, PEFT (LoRA / DoRA), knowledge distillation, FastAPI, WebSockets, AudioWorklet]
repo: https://github.com/rayedriasat/Pruning-SeamlessM4T
cover: ../../assets/projects/seamless-duplex.jpg
coverAlt: The duplex web app. A 'ready, hold to talk' status, a target-language picker set to Hindi, push-to-talk and always-listen modes, and a log of speech, translation and timing events.
detailPage: true
---

## The problem

SeamlessM4T v2 Large translates speech directly into speech across about a hundred languages, but its speech-to-speech path has 1.8 billion parameters and needs around 6.5 GB of GPU memory. The question we asked was practical: how far can it be structurally pruned, and how much quality can be recovered, while still producing intelligible translations on consumer hardware?

## Why it was interesting

Structured pruning removes whole layers and vocabulary rows, so the smaller model needs no sparse kernels. The difficulty is that SeamlessM4T is a chain of components (speech encoder, text decoder, text-to-unit model, vocoder) and damage in one stage can be invisible to the metric you use on another.

## What I did

This was a team project. The repository credits me with the compression pipeline, the final multilingual notebooks, local inference and the duplex web app. Teammates: Md. Tanvir Chowdhury and Nazmus Sakib Nihal.

Before the team pipeline, I ran an individual study on the speech encoder alone for English to Bengali. To see if I could prune the encoder, I scored each of the 24 Conformer layers by measuring the angular distance between their input and output and then kept 14 of them. To recover the loss in quality, I tried using the MSE loss to distill the hidden states from the pruned encoder, but this caused the text-to-unit model to produce repeated unit tokens, audible as phoneme loops, because the outputs from the pruned encoder were out-of-distribution for the frozen decoder. I then tried fine-tuning the encoder with the cross-entropy loss for speech-to-text translation, which increased the ChrF score on 20 utterances from the FLEURS test set from 15.93 to 20.74, still well below the 48.12 baseline. These are preliminary individual results, described in the [individual report](https://github.com/rayedriasat/cse465-voice-project/blob/main/CSE465_Project_Summary_Report.md).

## Method

The final pipeline has eight phases:

1. Vocabulary pruning to the five target languages (239M parameters removed with no retraining).
2. Speech encoder from 24 to 16 layers, guided by Block Influence.
3. Conservative layer merging in the text-to-unit model.
4. Speech encoder from 16 to 14 layers.
5. Text decoder from 24 to 14 layers.
6. Knowledge-distillation recovery from the unpruned teacher.
7. LoRA / DoRA recovery, with adapters merged into the weights.
8. Deployment in a real-time duplex voice app.

Block Influence was used as a pre-filter only. Every layer removal was confirmed with a translation-quality check, and quality was measured with ChrF on ASR transcripts of the generated speech, because text-only scores missed vocoder artefacts.

![The eight-phase compression pipeline, from the 1805M-parameter baseline to the 1087M-parameter final model.](../../assets/projects/seamless-pipeline.svg)

## Results

| Phase | Params | ChrF | RTF |
|---|---:|---:|---:|
| Baseline SeamlessM4T v2 Large | 1805.5M | 46.49 | 0.2455 |
| After all pruning (phase 5) | 1030.9M | 25.32 | 0.1881 |
| After distillation (phase 6) | ~1030M | 33.07 | 0.1484 |
| Final, LoRA / DoRA merged | 1087.9M | 33.73 | 0.1336 |

The text decoder had a quality cliff: going from 24 to 14 layers cost 10.4 ChrF, the practical limit of depth pruning for this architecture. Recovery after aggressive pruning was essential and won back 8.4 ChrF. Two negative results are documented too: FLAP-style width pruning broke generation after depth pruning, and a sub-500M target fell below usable quality.

## Deployment

The duplex web app streams 16 kHz microphone audio from the browser over a WebSocket. A small trained boundary adapter on top of SeamlessM4T's own speech encoder decides when the speaker has stopped, the FastAPI backend runs the pruned model, and translated speech streams back in 100 ms chunks. Speaking over the reply cancels generation and flushes playback.

## Limitations

- Coverage drops from about a hundred languages to five, by design.
- ChrF falls from 46.5 to 33.7. The model suits offline and resource-constrained use, not settings that need baseline quality.
- 200 evaluation utterances keep many pruning decisions affordable, but the numbers are indicative rather than leaderboard-grade.
- ONNX export is unfinished, and inference is GPU-only.
