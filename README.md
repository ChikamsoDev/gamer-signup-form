# Frontend Mentor - Gamer sign-up form solution

This is a solution to the [Gamer sign-up form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/gamer-sign-up-form). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Fill in the form with a callsign, email, password, and password confirmation, and accept the terms
- Receive form validation messages if any field is missed or filled in incorrectly
- Show and hide each password with the eye button
- See a password strength meter update as they type
- See a loading state on the button while the form submits, then a success message
- Complete the form only using their keyboard
- Have inputs, hints, error messages, and the success message announced on their screen reader
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![Desktop Page](./screenshot.jpg), ![Mobile Page](./screenshot2.jpg)

### Links

- Solution URL: [Solution URL](https://github.com/ChikamsoDev/gamer-signup-form)
- Live Site URL: [Live site URL](https://chikamsodev.github.io/gamer-signup-form/)

## My process
I had started out with a wireframe sketch using a pen and paper designing what elements would be kept were it's styling and when i was done i handed it over to Claude AI and asked it to generate both the HTML and CSS files i quickly inspected it and made my changes in the fonts and root variables as it made some errors there next was JS i started by designing some form validation, and completed the design

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow

### What I learned

how to se the before and after pseudoclasses to insert decorative content before and after the actual content of the selected element

To see how you can add code snippets, see below:

```html
<h1>Some HTML code I'm proud of</h1>
```
```css
.form-container { position: relative; display: flex; flex-direction: column; gap: 24px; padding: 1.25rem; background: var(--n900); border: 1px solid var(--n700); }
/* the green corners: two empty boxes, each showing only two borders */
.form-container::before, .form-container::after { content: ""; position: absolute; width: 24px; height: 24px; border: 0 solid var(--lime); }
.form-container::before { top: -1px; left: -1px; border-width: 2px 0 0 2px; }
.form-container::after { bottom: -1px; right: -1px; border-width: 0 2px 2px 0; }
```

**Note: Delete this note and the content within this section and replace with your own learnings.**

### Continued development

I intend to strengthen my understanfing of web rules staus codes, APIs, SEO rules, etcetera

### AI Collaboration

- What tools did you use Claude AI
- How did you use them Primarily generating solutions reviewing mistakes or just pointing out optimal ways i could have written my code

## Author

- Website - [Chikamso nwoha](https://chikamsodev.github.io/Personal-Portfolio/)
- Frontend Mentor - [@ChikamsoDev](https://www.frontendmentor.io/profile/ChikamsoDev)
- Twitter - [@ChikamsoDev](https://x.com/ChikamsoDev)

