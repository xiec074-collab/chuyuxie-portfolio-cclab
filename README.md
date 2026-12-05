# Chuyu Xie — Critical Computation Lab Portfolio

## Project Overview

This website is an interactive personal portfolio created for my Critical Computation Lab course at Parsons School of Design. It brings together seven creative coding projects and presents my personal identity, interests, and design aesthetic through an interactive digital experience.

Rather than creating a conventional portfolio, I wanted the website to feel like a personal scrapbook — a space where visitors can explore my work and gradually discover more about me.

## Inspiration & Visual Design

My main visual inspiration comes from Pinterest, particularly scrapbook layouts, handmade collages, visual diaries, and playful editorial designs.

I incorporated elements such as handwritten typography, paper textures, sticky notes, tape, pushpins, and photographs to create a more personal and tactile digital environment

## Website Structure & Interaction Design

### Home

<img width="60%" height="60%" alt="Screenshot 2026-12-05 at 00 15 34" src="https://github.com/user-attachments/assets/e395e140-8300-4c2b-aad3-654c3b09b07b" />

The homepage serves as the entrance to my portfolio. Instead of using only traditional navigation buttons, I designed three collage characters that function as clickable icons, guiding visitors to the Work, About, and Contact pages.

### Work
<p align="center">
  <img src="https://github.com/user-attachments/assets/71df7fd6-f052-4210-97b1-57b90a08e9f5" width="48%">
  <img src="https://github.com/user-attachments/assets/81e6cd2a-3782-4d0c-a756-f56f516fdc42" width="48%">
</p>

The Work page presents seven projects completed throughout the Critical Computation Lab course.

Each project has its own page, including a project description, design concept, development process, reflection, and an interactive p5.js sketch.

All seven sketches run directly within the website, allowing visitors to experience and interact with the original projects without leaving the portfolio or opening an external platform.

### About
<p align="center">
  <img src="https://github.com/user-attachments/assets/1481c476-078b-484e-9d4c-a78f719558ed" width="48%">
  <img src="https://github.com/user-attachments/assets/b34e41f4-5c58-4477-af79-5f7ecf5d5417" width="48%">
</p>

The About page introduces my personal background, personality, and interests beyond my academic work.

I designed an interactive photo-reveal experience to encourage visitors to actively discover more about me. Each interest is initially covered by a black overlay with an introductory description. When visitors click on it, the overlay gradually fades away over 1.3 seconds, revealing the photograph underneath.&#x20;

Through this design, I wanted the experience of getting to know someone to feel like a gradual process of discovery rather than simply reading a static biography.

### Contact
<img width="60%" height="60%" alt="Screenshot 2026-12-05 at 00 16 21" src="https://github.com/user-attachments/assets/228533bb-146d-4f17-b17c-3a0f893deefa" />


The Contact page provides my contact information and allows visitors to connect with me.

## File Structure

| File / Folder                 | Description                                                 |
| ----------------------------- | ----------------------------------------------------------- |
| `index.html`                  | Homepage                                                    |
| `work.html`                   | Project gallery                                             |
| `about.html`                  | Personal introduction and interactive interests             |
| `contact.html`                | Contact information                                         |
| Individual project HTML files | Seven creative coding project pages                         |
| `style.css`                   | Visual design, layout, and animations                       |
| `scripts/`                    | Website interaction scripts                                 |
| `sketches/`                   | Seven original p5.js projects                               |
| `vendor/`                     | Local p5.js libraries                                       |
| `assets/`                     | Images, collages, textures, résumé, and other visual assets |

## How to View the Website

**Live Website**

[https://xiec074-collab.github.io/chuyuxie-portfolio-cclab/](https://xiec074-collab.github.io/chuyuxie-portfolio-cclab/)

**Run Locally**

1. Download or clone this repository.
2. Open the entire project folder in VS Code.
3. Open `index.html` in a browser, or use the Live Server extension in VS Code.
4. Keep all files and folders together to ensure that the images, scripts, and interactive sketches load correctly.
