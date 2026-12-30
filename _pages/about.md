---
permalink: /
title: "Sungju Kim"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

I am a Ph.D. student and Graduate Research Assistant at **CASLAB**, Yonsei University, advised by [Prof. Daehoon Kim](https://sites.google.com/view/daehoonkim). My research lies in **Computer Architecture and Systems**, with a focus on **ML Systems** and **Hardware Security**.

## Research Interests
* **ML Systems:** Optimization of machine learning models and workloads across hardware and software stacks.
* **Hardware Security:** Defense mechanisms against RowHammer attacks and microarchitectural side channels.

## News
<ul class="home-news">
  <li><span class="news-date">2026.09</span> A paper was accepted to <strong>ASPLOS 2027</strong>.</li>
  <li><span class="news-date">2026.07</span> A paper was accepted to <strong>IEEE CAL</strong>.</li>
  <li><span class="news-date">2026.07</span> A paper was accepted to <strong>MICRO 2026</strong>.</li>
  <li><span class="news-date">2026.06</span> A paper was accepted to <strong>IEEE CAL</strong>.</li>
  <li><span class="news-date">2026.03</span> Two papers were accepted to <strong>ISCA 2026</strong>.</li>
  <li><span class="news-date">2026.03</span> A paper was accepted to <strong>IEEE CAL</strong>.</li>
  <li><span class="news-date">2025.05</span> A paper was accepted to <strong>ISLPED 2025</strong>.</li>
  <li><span class="news-date">2024.07</span> A paper was accepted to <strong>PACT 2024</strong>.</li>
</ul>

## Selected Publications
<div class="pub-list pub-list--compact">
  {% for post in site.publications reversed %}
    {% if post.venue_short == "ASPLOS" or post.venue_short == "MICRO" or post.venue_short == "ISCA" %}
      {% include publication-item.html post=post %}
    {% endif %}
  {% endfor %}
</div>
<p class="view-all-link"><a href="/publications/">View all {{ site.publications.size }} publications →</a></p>

## Education
* **Ph.D. in Electrical and Electronic Engineering**, Yonsei University · Mar. 2025–Present
  <br><span class="meta-muted">Advisor: <a href="https://sites.google.com/view/daehoonkim">Prof. Daehoon Kim</a></span>
* **M.S. in Electrical Engineering and Computer Science**, DGIST · Feb. 2025
  <br><span class="meta-muted">Advisor: <a href="https://sites.google.com/view/daehoonkim">Prof. Daehoon Kim</a> · Thesis: <em>“MX-Format Quantization Optimization for Lightning-NeRF”</em></span>
* **B.S. in Transdisciplinary Studies**, DGIST · Aug. 2022

## Contact
* **Email:** sungju.kim [at] yonsei.ac.kr
* **Office:** Room 212D, Engineering Research Park, Yonsei University, 50 Yonsei-ro, Seodaemun-gu, Seoul, Republic of Korea
* **Links:** [Google Scholar](https://scholar.google.com/citations?user=37rj4B0AAAAJ&hl=ko) · [ORCID](https://orcid.org/0009-0006-7869-7145) · [GitHub](https://github.com/sungjukim99)

<script>
  document.addEventListener("click", function (e) {
    var toggle = e.target.closest(".pub-bib-toggle");
    if (toggle) {
      var id = toggle.getAttribute("data-target");
      var box = document.getElementById(id);
      if (!box) return;
      var open = box.hasAttribute("hidden");
      if (open) {
        box.removeAttribute("hidden");
        toggle.setAttribute("aria-expanded", "true");
        toggle.classList.add("is-active");
      } else {
        box.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
        toggle.classList.remove("is-active");
      }
      return;
    }

    var copyBtn = e.target.closest(".pub-copy-btn");
    if (copyBtn) {
      var codeId = copyBtn.getAttribute("data-copy-from");
      var codeEl = document.getElementById(codeId);
      if (!codeEl || !navigator.clipboard) return;
      navigator.clipboard.writeText(codeEl.textContent).then(function () {
        var orig = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        copyBtn.classList.add("is-copied");
        setTimeout(function () {
          copyBtn.textContent = orig;
          copyBtn.classList.remove("is-copied");
        }, 1600);
      });
    }
  });
</script>
