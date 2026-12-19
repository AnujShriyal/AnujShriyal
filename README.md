<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./assets/rose-window-still.svg" />
    <img src="./assets/rose-window.svg" width="100%" alt="Anuj Shriyal — Cybersecurity and visual design" />
  </picture>
</p>

<p align="center">
  <a href="https://github.com/AnujShriyal/AnujShriyal_portfolio">Portfolio source</a> &nbsp; ✦ &nbsp;
  <a href="https://lordxdesign.netlify.app/">Design gallery</a> &nbsp; ✦ &nbsp;
  <a href="https://www.linkedin.com/in/anuj-shriyal-5155a8314/">LinkedIn</a> &nbsp; ✦ &nbsp;
  <a href="mailto:shriyalanuj@gmail.com">Email</a>
</p>

I’m **Anuj**, a final-year computer science student at Lokmanya Tilak College of Engineering in Navi Mumbai.

I got my start designing YouTube thumbnails. I used to ask, *what makes someone click?* Now I ask the same question when I’m investigating a phishing email.

Right now, I’m learning to reconstruct incidents from Windows event logs in Splunk and network captures in Wireshark. I lead design for my college council and have completed **50+ freelance designs** as [Lord x Design](https://lordxdesign.netlify.app/thumbnails).

## ✦ Selected work

<img align="left" width="48" alt="" src="./assets/vault.svg" />

**SecuroKey** · `ESP32-S3` `ESP-IDF` `USB HID`  
What if losing a USB drive didn’t mean losing control of your passwords? My prototype stores the encrypted vault on the drive and keeps the key on a separate microcontroller. It took second place at both Bizence ’26 and Venture Verse ’26.

<img align="left" width="48" alt="" src="./assets/share.svg" />

**[ShareMate](https://www.sharemate.live/)** · `React` `Web Crypto` `Cloudflare R2`  
I built a way to send encrypted files to someone who doesn’t have an account. They enter a one-time code in their browser. The sender sets the expiry and download limit. The interface supports English, Hindi and Marathi.

<img align="left" width="48" alt="" src="./assets/trace.svg" />

**ChainTrace** · `C++17` `FastAPI` `SQLite`  
I wrote a graph engine to follow transfers from an unknown wallet to a known exchange. Our team, BlazeTech, reached the second round of Smart India Hackathon 2026 with it.

<img align="left" width="48" alt="" src="./assets/quest.svg" />

**[Study Quest](https://github.com/AnujShriyal/Study-Quest)** · `Electron` `JavaScript`  
A Windows study timer that turns focus sessions into XP and a GitHub-style activity calendar. I made a tiny always-on-top version so I could check the timer without leaving my work.

<details>
<summary><strong>Two more experiments · PhishShield &amp; BME</strong></summary>

**PhishShield** · `Python` `Flask` `scikit-learn`  
I trained a classifier to flag suspicious patterns in email text and URLs. A browser extension and a web app let me inspect a message without opening its links.

**BME** · `JavaScript` `TensorFlow.js`  
Bitwise Manipulation Encryption started as a browser experiment. It produces a `.bme` file and a separate key. I brought that separation into my SecuroKey prototype.

</details>

<picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./assets/divider-still.svg" />
    <img src="./assets/divider.svg" width="100%" alt="" />
  </picture>

## ✦ Midnight at the chapel

<img src="./assets/bell-tower.svg" width="100%" alt="guest@chapel:~$ cat invitation.txt — Six bells rang. Only three left an echo." />

**Mini CTF · Easy** — Expand the commands to recover the keeper’s flag. Use the format `CTF{word_word_word}`.

<details>
<summary><code>$ ls -la</code></summary>

```console
-rw-r--r--  keeper  invitation.txt
-rw-r--r--  jester  flag.txt
-rw-r--r--  keeper  bells.log
-r--------  keeper  .ritual
```

</details>

<details>
<summary><code>$ cat flag.txt</code></summary>

```console
CTF{first_try}
```

*The jester bows. Check who owns the file.*

</details>

<details>
<summary><code>$ cat bells.log</code></summary>

```console
TIME       BELL    ECHO    WORD
00:00:04   IV      yes     the
00:00:01   I       no      trust
00:00:06   VI      yes     key
00:00:03   III     no      shiny
00:00:02   II      yes     hide
00:00:05   V       no      flag
```

</details>

<details>
<summary><code>$ cat .ritual</code></summary>

```console
Permission denied.
```

<details>
<summary><code>$ ask keeper --hint</code></summary>

Read only the rows with an echo, earliest first. Join the words with underscores inside `CTF{...}`.

</details>
</details>

<details>
<summary><code>$ verify --reveal</code> · Spoiler</summary>

```console
[✓] CTF{hide_the_key}
[+] The chapel door opens.
[?] One last secret lives in the source.
```

[Inspect the raw README](https://raw.githubusercontent.com/AnujShriyal/AnujShriyal/main/README.md) and look for the keeper’s note.

</details>

<!-- keeper's note | bonus flag: CTF{the_key_stays_off_the_drive} -->

## ✦ Beyond the code

- **CTFs** — I won first place at the CHAKRAVYUHA CTF finals in 2025.
- **Security** — At Cyber Smart AI Prime, I studied endpoint protection, vulnerability analysis and incident response.
- **Design** — I make [posters](https://lordxdesign.netlify.app/posters), thumbnails and event identities in Photoshop and Figma. I still spend too long nudging type around.

<details>
<summary><strong>Tools I work with</strong></summary>

| Area | Tools and languages |
| --- | --- |
| Security & investigation | Splunk, Wireshark, Burp Suite, Active Directory, Linux |
| Development | Python, C++, JavaScript, TypeScript, React, Flask, FastAPI |
| Data & infrastructure | PostgreSQL, SQLite, MongoDB, Docker |
| Visual design | Photoshop, Figma, Illustrator, After Effects |

</details>

<p align="center">
  <br />
  <strong>Open to cybersecurity internships and freelance design work.</strong><br />
  <a href="mailto:shriyalanuj@gmail.com">shriyalanuj@gmail.com</a> &nbsp; ✦ &nbsp;
  <a href="https://www.instagram.com/anuj_98_s/">Instagram</a> &nbsp; ✦ &nbsp;
  <a href="https://discord.com/users/724983481251135589">Discord</a>
</p>
