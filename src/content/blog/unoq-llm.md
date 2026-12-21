---
title: 'unoq-llm: a read-only Yocto image for llama.cpp'
date: 2026-12-19
tags: yocto, embedded, llama.cpp, arm
summary: Squeezing llama.cpp onto the Arduino UNO Q's Adreno 702 and four A53s - and the boot handoff that still refuses to cooperate.
---

# unoq-llm: a read-only Yocto image for llama.cpp

The Arduino UNO Q is a Qualcomm QRB2210 (QCM2290): four Cortex-A53s, an Adreno 702, 4 GB of LPDDR4X, eMMC with A/B slots, and a little STM32 for the real-time side. `unoq-llm` is a Yocto layer that builds a minimal image for it, tuned end to end for llama.cpp inference on the GPU and three of the four cores.

## The image

It is `core-image-minimal` with a very specific personality:

- **sysvinit + busybox mdev**, no systemd, no udev, glibc because the proprietary Adreno userspace needs it.
- **Read-only rootfs**, with tmpfs on `/tmp`, `/run`, `/var/log`, `/var/volatile` and the OpenCL cache. `/dev/shm` is a huge-page tmpfs, so the model and KV cache live on 2 MB pages.
- **USB-C networking**: the port is a configfs USB gadget, ECM by default so macOS works with no driver, RNDIS optional for Windows. The device is `192.168.7.2/24` and its busybox `udhcpd` hands the host `192.168.7.10`.
- **dropbear SSH**, root login with an empty password for bench use, and adbd disabled so the gadget owns the port exclusively.
- **Adreno OpenCL** userspace and firmware, and nothing else: no Wayland or X11, no Mesa desktop stack, no Bluetooth, no audio, no containers, no WiFi stack.

`/sbin/preinit` runs as PID 1 before sysvinit, mounts the volatile filesystems, brings up `usb0` and dropbear first, applies the tuning, then `exec`s init. SSH comes up before the rest of userspace, which matters when there is no serial console.

## Tuning the board

The kernel command line tells the story:

```
isolcpus=1,2,3 rcu_nocbs=1,2,3 irqaffinity=0 nohz_full=1-3
mitigations=off cpuidle.off=1 usbcore.autosuspend=-1
```

Cores 1-3 are isolated for inference; core 0 takes every IRQ and all housekeeping. The kernel is built with `HZ_1000`, `PREEMPT`, tickless isolated cores, transparent huge pages, zram swap with LZ4, and the debug overhead (`KSM`, `AUDIT`, `SLUB_DEBUG`, `FTRACE`) turned off.

At runtime, governors are locked to `performance`, KGSL is forced on with a long idle timer, IRQs and unbound workqueues are pinned to core 0, and the eMMC scheduler is set to `none` with 2 MB read-ahead. `llama-server` runs as `SCHED_RR 50` pinned to cores 1-3 with `-ngl 99 -t 3 -c 4096`, flash attention on, `q8_0` K/V cache, and mmap plus mlock loading.

## The llama.cpp build

The recipe is where the Arm details live: Adreno OpenCL kernels, embedded kernels, pthreads instead of OpenMP, no Hexagon, LTO, and `-mcpu=cortex-a53+crc+crypto`. Cortex-A53 is ARMv8.0-A, so no `dotprod`, `i8mm` or `fp16` instructions are emitted, whatever the compiler would like. The Adreno 702 is a6xx and does not expose `cl_khr_subgroups`; llama.cpp detects that at runtime and the Adreno-safe kernels are selected. Q4_0 is the weight format Qualcomm's kernels are tuned for.

## Where it stands

The build is green: `core-image-minimal` builds for `uno-q` across all 5808 tasks, the layer parses, and `yocto-check-layer` passes.

Hardware bring-up is not. The kernel boots in QEMU both bare and under real UEFI firmware, and its config is nearly identical to the working Debian kernel, but the Yocto image never reaches userspace on the UNO Q. ABL/U-Boot end up in fastboot with slot A marked unbootable, and with no serial console on `ttyMSM0` every test only shows USB re-enumeration, which is ambiguous. Arduino's official Debian image boots on the same board and is the known-good reference: systemd-boot, a BLS type #1 entry, the same U-Boot commit, an empty `misc` environment.

The next moves are a serial console on `ttyMSM0`, a stock-BSP build as a baseline, or deploying the tuned llama.cpp stack onto the working Debian image and measuring there. The full investigation log is in `docs/BRINGUP.md`, and `tune-llama.sh` sweeps threads, batch sizes, KV type, flash attention and GPU offload once the board boots this image.

## Caveats

`debug-tweaks` means root SSH with an empty password: lab use only. And because the rootfs is read-only, SSH host keys live in tmpfs and regenerate every boot, so `StrictHostKeyChecking accept-new` is the pragmatic setting.

The layer is [wiyw/unoq-llm](https://github.com/wiyw/unoq-llm) - build it with kas from the `uno-q` machine in meta-qcom-arduino plus this layer, flash via EDL with `qdl`, and drop a Q4_0 GGUF at `/usr/share/models/model-q4_0.gguf`.
