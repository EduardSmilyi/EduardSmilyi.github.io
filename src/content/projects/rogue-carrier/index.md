---
title: "Rogue Carrier"
tagline: "Open-world survival strategy"
summary: "DevOps: rebuilt the Jenkins CI/CD pipelines for Unreal Engine builds and Steam deployment, and migrated the engine repo to on-premises GitLab with full history."
role: "DevOps"
order: 20
platforms: ["PC"]
technologies: ["Unreal Engine", "Jenkins", "GitLab", "Steam"]
languages: []
cover: ./cover.webp
coverAlt: "Rogue Carrier announcement trailer artwork with a red carrier ship at sea"
video: "https://www.youtube.com/watch?v=nOhorwBAbt8"
links:
  - label: "Steam"
    url: "https://store.steampowered.com/app/3714000/Rogue_Carrier/"
gallery: []
---

- I took over and refactored the Jenkins build agent and CI/CD pipelines for game deployment.
- I established a complex automated multi job CI/CD pipeline with:
  - Unreal Engine building, and packaging;
  - Jenkins Shared Library repo for pipeline stability (Infrastructure as Code);
  - the game building based on the pre-built engine packages and parameterized environment;
  - the game packages deployment to Steam.
- I performed Unreal Engine git repo migration to GitLab on premises and merged old local repo with the official repo preserving full revision history.
