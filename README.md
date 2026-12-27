<div align="center">
  <h1>EgoGears</h1>
  <h3>Does Local Video Understanding Transfer Across Encounters? The EgoGears Benchmark</h3>
  <div>
    <a href="https://insait.ai/yuedong-tan/">Yuedong Tan</a><sup>1,4,*</sup>&emsp;
    <a href="https://scholar.google.com/citations?user=TR4XTmAAAAAJ">Lei Qi</a><sup>2,*</sup>&emsp;
    Yu Liu<sup>5</sup>&emsp;
    Di Wen<sup>3</sup>&emsp;
    Ruiping Liu<sup>3</sup>&emsp;
    Xiaoye Wang<sup>1</sup><br>
    Yufan Chen<sup>3</sup>&emsp;
    Junwei Zheng<sup>3</sup>&emsp;
    Chengzhi Wu<sup>3</sup>&emsp;
    Chen Zhang<sup>3</sup>&emsp;
    Zhihang Chen<sup>3</sup>&emsp;
    Haiwen Sun<sup>3</sup><br>
    Zongwei Wu<sup>4</sup>&emsp;
    Radu Timofte<sup>4</sup>&emsp;
    Danda Pani Paudel<sup>1</sup>&emsp;
    <a href="https://scholar.google.com/citations?user=pA9c0YsAAAAJ">Kunyu Peng</a><sup>3,&#8224;</sup>
  </div>
  <br>
  <sub><sup>1</sup> INSAIT, Sofia University “St. Kliment Ohridski” &emsp; <sup>2</sup> Technical University of Munich &emsp; <sup>3</sup> Karlsruhe Institute of Technology</sub><br>
  <sub><sup>4</sup> University of Würzburg &emsp; <sup>5</sup> Institute of Information Engineering, CAS</sub><br>
  <br>
  <sup>*</sup> Equal contribution &emsp; <sup>&#8224;</sup> Corresponding author
  <br><br>
  <strong>Accepted to <a href="https://openreview.net/forum?id=ZCbtbLdAP9">ICLR 2027</a></strong> 🎉
</div>

---

### 🚀 Quick Links

<p align="center">
  <a href="https://lei-qi-233.github.io/EgoGears/"><img src="https://img.shields.io/badge/🌐%20Project-Website-blue" alt="Project Website"/></a>
  <a href="https://arxiv.org/abs/2609.37938"><img src="https://img.shields.io/badge/arXiv-Paper-b31b1b?logo=arxiv" alt="arXiv Paper"/></a>
  <a href="https://huggingface.co/datasets/lei-qi-233/EgoGears"><img src="https://img.shields.io/badge/Hugging%20Face-Dataset-orange?logo=huggingface" alt="Hugging Face Dataset"/></a>
  <a href="https://lei-qi-233.github.io/EgoGears/leaderboard/"><img src="https://img.shields.io/badge/Benchmark-Leaderboard-2e8b57" alt="Benchmark Leaderboard"/></a>
</p>

---

### 📰 News

- **[2026-12-18]** 🌐 Our [project website](https://lei-qi-233.github.io/EgoGears/) is now live! Explore the benchmark, interactive question examples, construction pipeline, and evaluation results.
- **[2026-12-17]** 🎉 Our paper has been accepted to **ICLR 2027**!

---

## Introduction

**EgoGears** (Egocentric Gaits, Environments, and Ambient Real-world Scenarios) is a first-person outdoor video-understanding benchmark that evaluates whether models can transfer local video understanding across repeated encounters with the same physical environment. It covers slow walking, fast walking, and running under daytime and nighttime conditions, with questions designed to assess local understanding, evidence integration, and cross-recording correspondence.

## Repository Overview

This repository contains the code and intermediate files used to construct and evaluate the EgoGears benchmark.

> **Repository status:** This repository is still being organized. File names and contents will continue to be refined, and more detailed documentation will be added in future updates.

The **question–answer annotations, evaluation results, and statistical information** are available on the [EgoGears Hugging Face page](https://huggingface.co/datasets/lei-qi-233/EgoGears). Video files are currently undergoing anonymization and will be released on the same page in a future update.

## Dataset Overview

| Item | Count |
| --- | ---: |
| First-person outdoor recordings | 126 |
| Outdoor routes | 39 |
| Total video duration | 22.6 hours |
| Total questions | 2,054 |
| EgoGears-Single questions | 567 |
| EgoGears-Multi questions | 1,487 |
| Multi-video questions requiring cross-recording correspondence | 531 |

- **EgoGears-Single:** Evaluates visual, spatial, motion, and temporal understanding from individual video clips.
- **EgoGears-Multi:** Evaluates reasoning over distributed video evidence, ranging from evidence integration within a single recording to correspondence across independent recordings.

## Key Findings

- **Every comparable configuration scores lower on multi-video questions.** Across the 20 configurations evaluated in comparable modes on both splits, mean exact-set accuracy drops from **48.7%** to **26.2%**, a gap of **22.5 percentage points**. Under exact-set scoring, a prediction is correct only if it matches the complete set of correct options.
- **Answer format and scoring explain only part of the gap.** The mean gap is 14.6 points on single-choice questions, 20.4 points on multi-select questions, and 13.3 points under partial credit, and it remains positive for every configuration.
- **The gap is not explained simply by additional videos or recording boundaries.** The paper identifies observation–evidence binding and ordered route-state tracking as the central bottlenecks.
- **Reasoning helps selectively.** Across eight matched single-video comparisons, enabling reasoning improves every configuration by a median of 7.8 points, with larger gains on ego-relative spatial relations (14.0 points) than on trajectory questions (3.7 points).

For detailed analyses, interactive examples, and the benchmark construction pipeline, explore the [project website](https://lei-qi-233.github.io/EgoGears/). For model-level evaluation results, visit the [leaderboard](https://lei-qi-233.github.io/EgoGears/leaderboard/).

---

## Contributors

The EgoGears benchmark dataset and this GitHub repository are established and maintained by:

- **[Lei Qi](https://github.com/LEI-QI-233)**<sup>*</sup>: Dataset construction, feasibility study, manuscript writing & visualization.
- **[Yuedong Tan](https://github.com/supertyd)**<sup>*</sup>: Dataset construction, code implementation & experimental evaluation.
- **[Kunyu Peng](https://cvhci.iar.kit.edu/people_2123.php)**: Research supervision.

<sup>*</sup> Equal contribution (co-first authors).

## Citation

If you find EgoGears useful in your research, please cite our paper:

```bibtex
@inproceedings{tan2027egogears,
  title     = {Does Local Video Understanding Transfer Across Encounters? The {EgoGears} Benchmark},
  author    = {Tan, Yuedong and Qi, Lei and Liu, Yu and Wen, Di and Liu, Ruiping and Wang, Xiaoye and Chen, Yufan and Zheng, Junwei and Wu, Chengzhi and Zhang, Chen and Chen, Zhihang and Sun, Haiwen and Wu, Zongwei and Timofte, Radu and Paudel, Danda Pani and Peng, Kunyu},
  booktitle = {The Fifteenth International Conference on Learning Representations (ICLR)},
  year      = {2027},
  url       = {https://openreview.net/forum?id=ZCbtbLdAP9}
}
```
