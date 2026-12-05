---
layout: project
category: "Hardware"
title: "Time Capsule USB — RP2040"
description: "A custom RP2040 hardware time capsule USB stick with ultra-low-power RTC power gating designed to lock files until a future date."
icon: "fa-microchip"
featured_order: 4
year: "2025"
status: "Prototype v1"
tools: "KiCad, C/C++ (Pico SDK), Hot-Air Rework, Microscope"
hardware: "RP2040 (QFN-56), W25Q128JV 16MB Flash, RV-3028-C7 RTC, TPL5110 Timer"
github: "https://github.com/jaxfry/TimeCapsule"
---

The idea behind this project was to build a physical digital time capsule. You plug it in over USB-C, drag your files onto it, and name them with the date you want them unlocked (like `2030-01-01.txt`).

Once unplugged, the board cuts power to the main microcontroller and counts down in the background. It's architected to run for **7–10 years on a single CR2032 coin cell** by pairing an ultra-low-power RTC (`~45 nA`) with a hardware nano-timer and MOSFET power gating. When the unlock date arrives, an onboard LED blinks to signal that the files are ready to be read.

---

### Hardware Architecture

- **MCU:** Raspberry Pi RP2040 (QFN-56)
- **Storage:** 16MB Winbond Flash (`W25Q128JV`)
- **RTC:** `RV-3028-C7` ultra-low-power real-time clock (~45 nA timekeeping current)
- **Power Gating:** `TPL5110` nano-timer + MOSFET switches to isolate the RP2040 while unplugged
- **Power:** CR2032 coin cell + 5V USB-C power switching via `AP2112K` regulator

---

### First-PCB Assembly Postmortem

Designing the schematic and compact 2-layer board in KiCad went smoothly—it was my very first custom PCB—but hand-assembling rev 1 taught me a ton of practical design-for-manufacturing (DFM) lessons I've carried into every board since:

- **Package sizing (0402 vs. 0603/0805):** I chose tiny `0402` passives alongside a `0.4 mm` pitch QFN-56 RP2040 to keep the USB stick compact, which made manual rework unforgiving.
- **Always order spare passives:** I ordered exact 1:1 component quantities from DigiKey, so losing a single 0402 resistor to tweezers paused the entire bring-up.
- **Order a stencil for fine-pitch QFN:** Hand-dispensing solder paste under a microscope without a steel stencil made consistent joints on the QFN-56 tough without dedicated rework access.

Even though rev 1 is still an uncompleted prototype on my desk, designing it end-to-end—power gating, USB-C power switching, flash routing, and DFM trade-offs—laid the groundwork for my later boards like the **Ultimate Useless Box** PCB.
