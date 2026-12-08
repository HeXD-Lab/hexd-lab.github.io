---
layout: page
title: Personalized AR Dance
permalink: /ar-dance/
description: Generating choreography people can shape, practice, and learn in augmented reality.
category: research
importance: 1
img: assets/img/publication_preview/ardance.gif
people:
  - name: Rawan Alghofaili
    title: Assistant Professor
    role: PI of HeXD Lab
    institution: UT Dallas
    profile: https://rawanmg.com/
    photo: /assets/img/headshots/rawan_alghofaili.png
  - name: Chandramallika Basak
    title: Professor of Psychology
    role: Lifespan Neuroscience and Cognition Lab
    institution: UT Dallas
    profile: https://profiles.utdallas.edu/cbasak
    photo: https://linc.utdallas.edu/files/2022/02/basak-180.jpg
  - name: Balakrishnan Prabhakaran
    title: Empire Innovation Professor
    role: Director, AI Plus Institute
    institution: University at Albany
    profile: https://www.albany.edu/ai-plus/faculty/balakrishnan-prabha-prabhakaran
    photo: https://www.albany.edu/sites/default/files/styles/person_page_thumbnail/public/2026-04/BP-April-3-2026.jpg.avif?itok=dIhN9nsi
  - name: Xulong Tang
    title: PhD Student
    role: Lead student researcher
    institution: UT Dallas
    profile: https://xulongt.github.io/
    photo: /assets/img/headshots/xulong_tang.png
---

<div class="row align-items-center mb-5">
  <div class="col-md-7">
    <h2>Can a dance be easier to remember and still physically challenging?</h2>
    <p>We build tools that let people shape a routine around the music they like, the movements they can perform, and the challenge they want. Our AR exergame tracks dancers as they practice and gives them feedback in real time.</p>
  </div>
  <figure class="col-md-5 mb-0">
    <img class="img-fluid rounded" src="{{ '/assets/img/publication_preview/ardance.gif' | relative_url }}" alt="Demonstration of the lab's personalized AR dance exergame">
    <figcaption class="small mt-2">Personalized dance synthesis in augmented reality · IEEE VR 2026</figcaption>
  </figure>
</div>

## Publications

Our AR dance synthesis work explores how to vary physical and cognitive demands. CustomDance gives creators control over generated choreography, while InterCoach explores how XR can support motor-skill practice and correction.

<div class="publications">
  {% bibliography --group_by none --query @*[danceproject=true]* %}
</div>

<h2 id="team">Team and collaborators</h2>

<style>
  .dance-team { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 155px), 1fr)); gap: 1rem; margin: 1.25rem 0 3rem; }
  .dance-person { padding: 1.25rem .75rem; text-align: center; border: 1px solid var(--global-divider-color); border-radius: .75rem; background: var(--global-card-bg-color); }
  .dance-person strong { margin: .4rem 0; line-height: 1.25; }
  .dance-person a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
  #team { scroll-margin-top: 5rem; }
</style>
<div class="dance-team">
  {% for person in page.people %}
  <article class="dance-person">
    <a href="{{ person.profile }}" class="d-block">
      <img src="{{ person.photo | escape }}" width="112" height="112" class="rounded-circle mb-2" style="object-fit: cover; object-position: center 30%;" alt="">
      <strong class="d-block">{{ person.name }}</strong>
    </a>
    <span class="d-block">{{ person.title }}</span>
    <span class="small d-block">{{ person.role }}</span>
    <span class="small d-block">{{ person.institution }}</span>
  </article>
  {% endfor %}
</div>

## Collaborate with us

We welcome collaborators in dance education, movement science, cognitive aging, and community-based learning. A dance educator could help design routines that introduce one new movement at a time. A cognition researcher could use those routines to study whether movement variety changes recall or enjoyment at a similar level of physical effort.

[Contact Rawan Alghofaili](mailto:rawan@utdallas.edu?subject=AR%20dance%20research%20collaboration)
