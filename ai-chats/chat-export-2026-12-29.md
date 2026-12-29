
### User

CIN checker Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours. FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available. Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it. There is one task. It takes about 3 hours. Send everything from the Send your work tab by Friday, 1 January at 11:59 pm India time. The task: build a CIN checker Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means: Valid or not (and if not, exactly what is wrong) Company or LLP Listed or unlisted State Year of incorporation Company type (public, private, one-person company, government company, …) Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …). How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge: How clear and pleasant it is to use, the first time, with no instructions Layout, typography, spacing and colour How it looks and works on a phone as well as on a laptop What it shows when the input is empty, wrong, or very long What to send Live link to the page. It must open for anyone, without signing in. Code repository. A public GitHub link, with all your code pushed. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder. A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below. Without the AI chats and the video, the project is not reviewed. The video: show us your project, as you would in a live interview Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most. We’d like to hear the story of your project: What you built. Open the page and use it, the way a customer would. How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code. The decisions you made. What did you choose, and why? What did you decide against? How you steered the AI. What did you ask for, and where did you have to change its direction? What the AI got wrong. Show us a real example. How you fixed it. How did you notice, and what did you do? Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you. If you read from a script, we can’t take your project forward, because we can’t tell what you understand. The next round: live, with your AI tools If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it. What we look at Does it work? We’ll paste in tricky numbers. Is it well designed? Would a first-time visitor understand it and enjoy it? How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer. Do you understand what you built? Can you explain it simply?

### Assistant

This is a great opportunity to demonstrate your **full-stack development, problem-solving, system design, and AI engineering skills**. The most important thing is not just building a CIN checker that works, but building one that feels like a real product that FileSure could launch tomorrow.

I'd approach this as a production-quality mini SaaS product rather than a basic form with validation.

## What we're going to build

**CIN Verify**

Product concept
# Know your company's identity.

Validate Indian CINs and LLPINs instantly with clear, structured results.

**Enter CINs or LLPINs**

One identifier per line. Supports bulk validation.

L17110MH1973PLC019786

AAA-1234

Up to 500 identifiers

Ready to validate

**Validation summary**

# 1
Valid
# 1
Invalid
# 2
Total

Illustrative product preview, not a working validator.

## Recommended technology stack

Layer | Technology
--- | ---
Frontend | React + Vite
Styling | Tailwind CSS
Icons | Lucide React
Validation | JavaScript validation engine
State management | React hooks
Testing | Vitest
Deployment | Vercel
Repository | GitHub

A frontend-only implementation is sufficient for this assignment because CIN/LLPIN structural validation does not require a backend or database.

## Features that can help you stand out

- **Bulk validation:** Accept multiple CINs and LLPINs.
- **Detailed decoding:** Explain each identifier character by character.
- **Precise error messages:** Identify incorrect length, invalid state code, invalid company classification, incorrect year, etc.
- **Smart formatting:** Automatically handle lowercase input and surrounding whitespace.
- **Results dashboard:** Valid, invalid, company and LLP statistics.
- **Export results:** Download validated results as CSV.
- **Responsive interface:** Professional desktop and mobile layouts.
- **Edge-case handling:** Empty input, duplicates, malformed identifiers and large batches.

## How we'll tackle the assignment

Phase | Work
--- | ---
1 | Research CIN and LLPIN formats
2 | Design validation architecture
3 | Build the validation engine
4 | Develop the UI
5 | Test edge cases and correct AI mistakes
6 | Deploy on Vercel
7 | Push code and prepare AI chat exports
8 | Record your 5-minute demonstration

**One particularly important detail:** We should distinguish between structural validity and actual MCA registration status. A correctly formatted CIN does not automatically prove that the company exists or is currently active. Our interface should communicate this accurately.

## Let's start building.

**Which approach would you prefer?**

I'd recommend React + Vite + Tailwind CSS, with a clean, premium fintech/legal-tech aesthetic.

I can guide you through the entire implementation, including the actual code, validation logic, testing, deployment, and preparation for the live AI interview.

