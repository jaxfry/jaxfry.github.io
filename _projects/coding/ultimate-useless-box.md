---
layout: project
category: "Hardware"
title: "Ultimate Useless Box"
description: "An ESP32-S3 useless box with personality—complete with a Time-of-Flight hand sensor, wheels to drive away, an OLED face, a retractable switch, and a custom PCB."
image: "/assets/images/projects/useless-box-cutaway.webp"
alt: "Fusion 360 cutaway of the Ultimate Useless Box showing servos, wheels, and custom PCB"
featured_order: 2
year: "2026"
tools: "ESP32-S3, C++, KiCad, Fusion 360, 3D Printing"
github: "https://github.com/jaxfry/Ultimate-Useless-Box"
---

Most useless boxes just flip a switch back off. This one has attitude.

Years ago I saw the **LuuMa EV3** useless box video and immediately wanted to build my own—until I realized Lego Mindstorms kits are way too expensive. A few years later, I decided to design my own from scratch using standard electronics, a custom PCB, and a few twists of my own.

Powered by an **ESP32-S3**, it uses a Time-of-Flight sensor to spot your hand *before* you even reach the switch, so it can react by driving away on its wheels, retracting the switch, or making faces at you on its OLED display.

---

### Key Features

- **Time-of-Flight Hand Detection:** Spots your hand approaching before you even touch the toggle switch.
- **Wheels & Driving Away:** Motorized wheels let the box literally run away when it's tired of being poked.
- **Retractable Switch:** Sometimes the easiest way to win is to hide the switch altogether.
- **OLED Display:** Shows animated faces and reactions depending on what you try to do.
- **Custom PCB & USB-C Power:** Designed a custom circuit board in KiCad with built-in USB-C charging and power management—building directly on the layout and assembly lessons from my first PCB.

---

### Renders & Custom PCB

![Ultimate Useless Box custom PCB 3D render]({{ '/assets/images/projects/useless-box-pcb.webp' | relative_url }})
![Ultimate Useless Box exterior render]({{ '/assets/images/projects/useless-box.webp' | relative_url }})
