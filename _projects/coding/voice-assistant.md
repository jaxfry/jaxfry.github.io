---
layout: project
category: "Hardware"
title: "Solace — Smart Bedside Assistant"
description: "A custom bedside smart speaker and hardware satellite for LifeLog, inspired by the classic Braun DN40 alarm clock. Qualified me for the Undercity Hardware Hackathon at GitHub HQ."
image: "/assets/images/projects/solace.jpeg"
image_position: "center 60%"
alt: "Top-down view of the Solace smart bedside assistant showing its matte black enclosure and circular speaker grille"
featured_order: 1
year: "2025"
tools: "Raspberry Pi, Python, Flutter / Dart, Fusion 360, 3D Printing"
hardware: "RPi 4 (2GB), 7\" Touchscreen, TPA3118 Amp, Peerless Speaker, Murata Buck Converter"
github: "https://github.com/jaxfry/Solace"
---

**Solace** is a physical, bedside extension of my [LifeLog](https://github.com/jaxfry/LifeLog) system. I wanted something better than a generic Google Home or phone screen on my nightstand—specifically, a dedicated device that looks great, displays daily stats, and lets me log voice journals before going to sleep.

The aesthetic is heavily inspired by Dieter Rams' iconic **Braun DN40** alarm clock, packed with modern hardware, a touchscreen UI, and a custom voice assistant.

Building this project also qualified me for **Undercity**, a Hack Club hardware hackathon at GitHub HQ in San Francisco—my first hackathon and first time flying internationally on my own. Over three days there, my team built an automated *Red Light, Green Light* game using a camera for motion tracking hooked up to a Nerf blaster so anyone who moved on red got shot.

---

### What It Does

- **Voice Journaling & Assistant:** Has a built-in mic and custom assistant to log voice entries straight into my LifeLog database and pull up quick info.
- **Bedside Dashboard:** Uses the official Raspberry Pi 7" touchscreen to display real-time insights, schedules, and daily metrics.
- **High-Quality Audio:** Instead of using a tinny piezo buzzer or cheap mini-speaker, I integrated a Peerless by Tymphany driver and a dedicated mono amp so music, alarms, and voice responses actually sound warm and clear.

---

### The Hardware & Power Setup

Getting a screen, amplifier, and Raspberry Pi into one custom 3D-printed enclosure meant dialing in the power and thermals:

- **Compute & Display:** Raspberry Pi 4 (2GB) hooked up to the official Raspberry Pi 7" Touch Display.
- **Audio Rig:** DAOKAI TPA3118 mono amplifier paired with a 2.5" Peerless full-range speaker driver.
- **Power System:** Powered by a 12V Mean Well power supply, stepped down to 5V for the Pi using a Murata buck converter. I added filtering capacitors, a ferrite core to cut down audio noise, and an inline 5A fuse for circuit protection.
- **Industrial Design:** Modeled the entire enclosure in Fusion 360 around the Braun DN40 proportions with mounting standoffs, press-fit ports, and acoustic volume for the speaker driver, then printed it on my 3D printer.

---

### Photos

![Solace front view showing the 3D-printed enclosure and touchscreen]({{ '/assets/images/projects/solace-build.jpeg' | relative_url }})
![Solace speaker grille and rear profile]({{ '/assets/images/projects/solace-speaker.jpeg' | relative_url }})
