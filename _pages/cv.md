---
layout: academic
title: "Curriculum Vitae"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

{% if site.author.cv_pdf %}
<div class="pub-page-meta">
  <span class="pub-count">Updated Dec 2026</span>
  <a class="pub-scholar-link" href="{{ site.author.cv_pdf }}" target="_blank" rel="noopener">
    View CV (PDF) <span aria-hidden="true">↗</span>
  </a>
</div>
{% endif %}

## Education

{% include academic-education.html %}

## Publications

<div class="pub-list pub-list--cv">
  {% for post in site.publications reversed %}
    {% include publication-item.html post=post cv=true %}
  {% endfor %}
</div>

## Projects

<div class="academic-records">
  <div class="academic-record"><div><strong>Chips and AI Innovation Center</strong><div class="record-meta">IITP–Yonsei Univ</div></div><span class="record-date">2025–2030</span></div>
  <div class="academic-record"><div><strong>Industry–Academia Collaboration Project</strong><div class="record-meta">Samsung Electronics</div></div><span class="record-date">2025–2026</span></div>
  <div class="academic-record"><div><strong>ML Compiler for On-Device AI</strong><div class="record-meta">IITP–ETRI</div></div><span class="record-date">2025–2027</span></div>
  <div class="academic-record"><div><strong>Data Utilization Planning and Verification for Fine-Tuning and Inference of On-Device Generative Models</strong><div class="record-meta">NIA</div></div><span class="record-date">2024</span></div>
  <div class="academic-record"><div><strong>Development of an On-Device NPU Architecture for Accelerating Generative AI Models</strong><div class="record-meta">Samsung Research</div></div><span class="record-date">2024</span></div>
  <div class="academic-record"><div><strong>AI Training Data Construction Project</strong><div class="record-meta">NIA</div></div><span class="record-date">2023</span></div>
  <div class="academic-record"><div><strong>Research on Memory-Centric Next-Generation Computing System Architectures</strong><div class="record-meta">IITP</div></div><span class="record-date">2022</span></div>
</div>

## Teaching Assistant Experience

{% include teaching-experience.html %}

## Skills
* **Programming Languages:** C, C++, Python, Bash, CUDA
* **Machine Learning Frameworks:** PyTorch
* **Architecture & Memory Simulators:** Ramulator, Ramulator 2, ChampSim, DRAMSim3
