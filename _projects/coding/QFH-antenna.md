---
layout: project
category: "SDR"
title: "QFH Antenna — Getting Images from Space"
description: "Built a handmade QFH antenna out of PVC and copper wire to receive and decode live weather satellite imagery from NOAA satellites using an SDR."
image: "/assets/images/posts/2025-02-18/space1.png"
alt: "NOAA weather satellite image decoded with handmade QFH antenna"
featured_order: 5
year: "2025"
tools: "RTL-SDR, PVC & Copper Tubing, Coax, APT Decoder"
---

I got interested in software-defined radio (SDR), bought an RTL-SDR dongle along with PVC tubing, wire, and coax cable, and built my first quadrifilar helix (QFH) antenna from scratch.

Once it was assembled, I took it out onto my balcony at 9 PM in the Canadian winter cold. The first pass didn't come through, and the second pass still didn't lock—by that point I was freezing, so I decided to give it one last shot on the next overhead pass. That third pass finally decoded cleanly.

Looking back, the earlier failed passes were likely a mix of obstructions (a metal room and trees blocking the horizon behind me), lower satellite elevation angles, and small dimensional tolerances from hand-building the antenna. Once the satellite cleared the skyline, the signal came right in.

Here are some of the decoded images received directly from orbit:

### Decoded Captures

![NOAA Satellite Image 1]({{ '/assets/images/posts/2025-02-18/space1.png' | relative_url }})
![NOAA Satellite Image 2]({{ '/assets/images/posts/2025-02-18/space2.png' | relative_url }})
![NOAA Satellite Image 3]({{ '/assets/images/posts/2025-02-18/space3.png' | relative_url }})
![NOAA Satellite Image 4]({{ '/assets/images/posts/2025-02-18/space4.png' | relative_url }})
![NOAA Satellite Image 5]({{ '/assets/images/posts/2025-02-18/space5.png' | relative_url }})
