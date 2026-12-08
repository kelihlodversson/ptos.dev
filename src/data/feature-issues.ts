// Curated tracker snapshots, not build-time or browser GitHub API calls.
export const issuesReviewedAt = "2026-12-08";
type FeatureIssue = {
  number: number;
  title: string;
  url: string;
  summary: string;
  status: 'Open' | 'In progress';
  implementation?: { label: string; url: string };
};
export const featureIssues: Record<string, FeatureIssue[]> = {
  "portable-architecture": [
    {"number": 75, "title": "Make QEMU ARM virt hardware discovery device-tree driven", "url": "https://github.com/kelihlodversson/pTOS/issues/75", "summary": "Replace fixed ARM hardware addresses with shared Device Tree resource discovery.", "status": "Open"},
  ],
  "address-spaces": [
    {"number": 76, "title": "Add ARM32 LPAE and high physical-address MMIO support", "url": "https://github.com/kelihlodversson/pTOS/issues/76", "summary": "Extend ARM32 physical addressing and device mappings with LPAE.", "status": "Open"},
  ],
  "userspace-aes": [
    {"number": 1031, "title": "[Epic] pTOS 1.0 modern GEM desktop distribution and release-readiness gates", "url": "https://github.com/kelihlodversson/pTOS/issues/1031", "summary": "Qualify bootable desktop images with the runtime, standard applications and hardware coverage required for a release.", "status": "Open"},
    {"number": 884, "title": "libaes: complete extended events, replay and application control", "url": "https://github.com/kelihlodversson/pTOS/issues/884", "summary": "Finish applicable extended events, input replay and application-control behavior.", "status": "Open"},
    {"number": 885, "title": "libaes: add applicable extended menus, objects and windowed forms", "url": "https://github.com/kelihlodversson/pTOS/issues/885", "summary": "Add extended menus, object support and windowed forms.", "status": "Open"},
    {"number": 886, "title": "libaes: finish extended window and clipboard compatibility", "url": "https://github.com/kelihlodversson/pTOS/issues/886", "summary": "Complete applicable extended window and clipboard behavior.", "status": "Open"},
  ],
  "native-applications": [
    {"number": 673, "title": "Complete shared pt/libc (libc.so) integration for native ELF applications", "url": "https://github.com/kelihlodversson/pTOS/issues/673", "summary": "Track wider integration and packaging of the existing shared pt/libc runtime.", "status": "Open"},
    {"number": 1128, "title": "[ELF/SDK] Complete dlopen/dlsym/dlclose/dlerror and runtime DSO lifecycle", "url": "https://github.com/kelihlodversson/pTOS/issues/1128", "summary": "Extend the existing native loader’s runtime API and shared-library lifecycle support.", "status": "Open"},
    {"number": 83, "title": "Add ELF64 userspace and a native 64-bit process ABI", "url": "https://github.com/kelihlodversson/pTOS/issues/83", "summary": "Define ELF64 loading and a native 64-bit userspace ABI alongside ELF32 support.", "status": "Open"},
  ],
  "graphics-fonts": [
    {"number": 1111, "title": "CDIS: heterogeneous surface formats, Atari interleaved bitplanes and mixed-mode composition", "url": "https://github.com/kelihlodversson/pTOS/issues/1111", "summary": "Extend composition to surfaces with different pixel formats, including Atari bitplanes.", "status": "Open"},
    {"number": 1130, "title": "CDIS: prefer scanout-matched packed truecolor surfaces", "url": "https://github.com/kelihlodversson/pTOS/issues/1130", "summary": "Let window surfaces match formats such as RGB565 scanout so the compositor can copy rows directly.", "status": "Open"},
    {"number": 637, "title": "vdi: skewed text turned by 90° loses its skew on 16-bit (true colour) screens", "url": "https://github.com/kelihlodversson/pTOS/issues/637", "summary": "Fix skewed, rotated text rendering on truecolor screens.", "status": "Open"},
    {"number": 94, "title": "VDI: boot/runtime validation on retained Atari Falcon/TT and Amiga MMU targets", "url": "https://github.com/kelihlodversson/pTOS/issues/94", "summary": "Qualify drawing and display modes on retained Atari and Amiga MMU targets.", "status": "Open"},
  ],
  "tos-gem": [
    {"number": 674, "title": "m68k: emulate Super() and Supexec() in user mode for classic programs", "url": "https://github.com/kelihlodversson/pTOS/issues/674", "summary": "Explore protected user-mode emulation of classic m68k Super() and Supexec() behavior.", "status": "Open"},
    {"number": 836, "title": "AES: Support version 3 (RSXHDR) resource files with 32-bit offsets", "url": "https://github.com/kelihlodversson/pTOS/issues/836", "summary": "Support version-3 resource headers and 32-bit resource offsets.", "status": "Open"},
    {"number": 849, "title": "AES: support the palette extension of new-format resource files", "url": "https://github.com/kelihlodversson/pTOS/issues/849", "summary": "Support embedded palettes in new-format resources alongside the implemented packed colour icons.", "status": "Open"},
  ],
  "hardware-devices": [
    {"number": 75, "title": "Make QEMU ARM virt hardware discovery device-tree driven", "url": "https://github.com/kelihlodversson/pTOS/issues/75", "summary": "Discover ARM platform resources from Device Tree instead of hardcoded addresses.", "status": "Open"},
    {"number": 76, "title": "Add ARM32 LPAE and high physical-address MMIO support", "url": "https://github.com/kelihlodversson/pTOS/issues/76", "summary": "Map and use ARM32 MMIO resources above 4 GiB.", "status": "Open"},
    {"number": 270, "title": "Implement the xHCI controller driver for Raspberry Pi 4/400 USB (usb/ucd_xhci.c is a stub)", "url": "https://github.com/kelihlodversson/pTOS/issues/270", "summary": "Implement the missing Raspberry Pi 4/400 xHCI controller operations.", "status": "Open"},
    {"number": 336, "title": "x86-64: storage driver, bootable media and physical hardware validation", "url": "https://github.com/kelihlodversson/pTOS/issues/336", "summary": "Add x86-64 storage, bootable media and physical-machine validation.", "status": "Open"},
    {"number": 74, "title": "Add Raspberry Pi 5 platform support", "url": "https://github.com/kelihlodversson/pTOS/issues/74", "summary": "Track the Raspberry Pi 5 platform proposal and its BCM2712/RP1 hardware scope.", "status": "Open"},
  ],
};
