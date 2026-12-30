---
layout: academic
permalink: /
title: "Sungju Kim"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

{% include base_path %}

I am a Ph.D. student at [CASLAB](https://caslab-yonsei.github.io/), Yonsei University, advised by [Prof. Daehoon Kim](https://sites.google.com/view/daehoonkim). My research focuses on **Computer Architecture and Systems**, particularly ML Systems, 3D Gaussian Splatting & Rendering Systems, and Hardware Security.

## Research Interests

<ul class="research-interests">
  <li><strong>ML Systems.</strong> Optimization of machine learning models and workloads across hardware and software stacks.</li>
  <li><strong>3D Gaussian Splatting &amp; Rendering Systems.</strong> Scalable training and real-time acceleration for neural rendering and 3DGS workloads.</li>
  <li><strong>Hardware Security.</strong> Defense mechanisms against RowHammer attacks and microarchitectural side channels.</li>
</ul>

## Recent News

<ul class="home-news">
  <li><span class="news-date">Dec 2026</span><span>Released our preprint <strong>Graft</strong> on <a href="https://arxiv.org/abs/2612.28181" target="_blank" rel="noopener">arXiv</a>.</span></li>
  <li><span class="news-date">Sep 2026</span><span>A paper was accepted to <strong>ASPLOS 2027</strong>.</span></li>
  <li><span class="news-date">Jul 2026</span><span>A paper was accepted to <strong>IEEE CAL</strong>.</span></li>
  <li><span class="news-date">Jul 2026</span><span>A paper was accepted to <strong>MICRO 2026</strong>.</span></li>
</ul>
<details class="earlier-news">
  <summary>Earlier news</summary>
  <ul class="home-news">
    <li><span class="news-date">Jun 2026</span><span>A paper was accepted to <strong>IEEE CAL</strong>.</span></li>
    <li><span class="news-date">Mar 2026</span><span>Two papers were accepted to <strong>ISCA 2026</strong>.</span></li>
    <li><span class="news-date">Mar 2026</span><span>A paper was accepted to <strong>IEEE CAL</strong>.</span></li>
    <li><span class="news-date">May 2025</span><span>A paper was accepted to <strong>ISLPED 2025</strong>.</span></li>
    <li><span class="news-date">Jul 2024</span><span>A paper was accepted to <strong>PACT 2024</strong>.</span></li>
  </ul>
</details>

## Selected Publications
<div class="pub-list pub-list--compact">
  {% for post in site.publications reversed %}
    {% if post.venue_short == "arXiv" or post.venue_short == "ASPLOS" or post.venue_short == "MICRO" or post.venue_short == "ISCA" %}
      {% include publication-item.html post=post %}
    {% endif %}
  {% endfor %}
</div>
<p class="view-all-link"><a href="{{ base_path }}/publications/">View all {{ site.publications.size }} publications →</a></p>

## Education

{% include academic-education.html %}

## Teaching Assistant Experience

{% include teaching-experience.html %}

## Contact

* **Email:** sungju.kim [at] yonsei.ac.kr
* **Office:** Room 212D, Engineering Research Park, Yonsei University, 50 Yonsei-ro, Seodaemun-gu, Seoul, Republic of Korea
* **Links:** [Google Scholar](https://scholar.google.com/citations?user=37rj4B0AAAAJ&hl=ko) · [ORCID](https://orcid.org/0009-0006-7869-7145) · [GitHub](https://github.com/sungjukim99)
