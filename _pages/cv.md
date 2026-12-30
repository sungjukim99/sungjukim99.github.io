---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

## Education
* **Ph.D. in Electrical and Electronic Engineering**, Yonsei University · Mar. 2025–Present
  <br><span class="meta-muted">Advisor: <a href="https://sites.google.com/view/daehoonkim">Prof. Daehoon Kim</a></span>
* **M.S. in Electrical Engineering and Computer Science**, DGIST · Feb. 2025
  <br><span class="meta-muted">Advisor: <a href="https://sites.google.com/view/daehoonkim">Prof. Daehoon Kim</a> · Thesis: <em>“MX-Format Quantization Optimization for Lightning-NeRF”</em></span>
* **B.S. in Transdisciplinary Studies**, DGIST · Aug. 2022

## Publications
<ul class="cv-pub-list">
{% for post in site.publications reversed %}
  <li>
    <span class="cv-venue">{{ post.venue_short | default: post.venue }} {{ post.year }}</span>
    <span class="cv-pub-title">{{ post.title }}</span>
    <div class="cv-pub-authors">{{ post.authors }}</div>
  </li>
{% endfor %}
</ul>

## Projects
* **Chips and AI Innovation Center**, IITP–Yonsei Univ · 2025–2030
* **Industry–Academia Collaboration Project**, Samsung Electronics · 2025–2026
* **ML Compiler for On-Device AI**, IITP–ETRI · 2025–2027
* **Data Utilization Planning and Verification for Fine-Tuning and Inference of On-Device Generative Models**, NIA · 2024
* **Development of an On-Device NPU Architecture for Accelerating Generative AI Models**, Samsung Research · 2024
* **AI Training Data Construction Project**, NIA · 2023
* **Research on Memory-Centric Next-Generation Computing System Architectures**, IITP · 2022

## Teaching
<ul class="cv-teach-list">
{% for post in site.teaching reversed %}
  <li>
    <strong>{{ post.title }}</strong> — {{ post.venue }}
    <span class="meta-muted">· {{ post.type }}</span>
  </li>
{% endfor %}
</ul>

## Skills
* **Programming Languages:** C, C++, Python, Bash, CUDA
* **Machine Learning Frameworks:** PyTorch
* **Architecture & Memory Simulators:** Ramulator, Ramulator 2, ChampSim, DRAMSim3
