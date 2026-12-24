# EgoGears

**Does Local Video Understanding Transfer Across Encounters? The EgoGears Benchmark**

*Accepted at ICLR 2027.*

**EgoGears** is a first-person outdoor video-understanding benchmark that evaluates whether models can transfer local video understanding across repeated encounters with the same physical environment. It covers slow walking, fast walking, and running under daytime and nighttime conditions, with questions designed to assess local understanding, evidence integration, and cross-recording correspondence.

---

### 🚀 Quick Links

<p align="center">
  <a href="https://lei-qi-233.github.io/EgoGears/"><img src="https://img.shields.io/badge/🌐%20Project-Website-blue" alt="Project Website"/></a>
  <a href="https://arxiv.org/abs/2609.37938"><img src="https://img.shields.io/badge/arXiv-Paper-b31b1b?logo=arxiv" alt="arXiv Paper"/></a>
  <a href="https://huggingface.co/datasets/lei-qi-233/EgoGears"><img src="https://img.shields.io/badge/Hugging%20Face-Dataset-orange?logo=huggingface" alt="Hugging Face Dataset"/></a>
  <a href="https://ameame1.github.io/EgoGears-Leaderboard/"><img src="https://img.shields.io/badge/Benchmark-Leaderboard-2e8b57" alt="Benchmark Leaderboard"/></a>
</p>

---

### 📰 News

- **[2026-12-18]** 🌐 Our [project website](https://lei-qi-233.github.io/EgoGears/) is now live! Explore the benchmark, interactive question examples, construction pipeline, and evaluation results.
- **[2026-12-17]** 🎉 Our paper has been accepted to **ICLR 2027**!

---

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

For detailed analyses, interactive examples, and the benchmark construction pipeline, explore the [project website](https://lei-qi-233.github.io/EgoGears/). For model-level evaluation results, visit the [leaderboard](https://ameame1.github.io/EgoGears-Leaderboard/).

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
  title     = {Does Local Video Understanding Transfer Across Encounters? The EgoGears Benchmark},
  author    = {Tan, Yuedong and Qi, Lei and Liu, Yu and Wen, Di and Liu, Ruiping and Wang, Xiaoye and Chen, Yufan and Zheng, Junwei and Wu, Chengzhi and Zhang, Chen and Chen, Zhihang and Sun, Haiwen and Wu, Zongwei and Timofte, Radu and Paudel, Danda Pani and Peng, Kunyu},
  booktitle = {The Fifteenth International Conference on Learning Representations (ICLR)},
  year      = {2027}
}
```
