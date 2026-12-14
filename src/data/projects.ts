export const projects = [
  {
    slug: 'paratos', group: 'projects', name: 'ParaTOS', category: 'Subproject',
    tagline: 'A bridge for classic TOS programs.',
    summary: 'Run compatible m68k TOS programs through ParaTOS emulation or OrthoTOS native execution.',
    repository: 'https://github.com/SapionAps/ParaTos',
    sections: [
      { title: 'Classic programs, different hosts', text: 'ParaTOS emulates the m68000 CPU with Musashi and translates guest system calls into host calls. The Linux and macOS backend runs compatible command-line programs. A separate native pTOS backend runs on ARM and x32. Programs that depend on direct Atari hardware access may be incompatible.' },
      { title: 'Launching PRGs on pTOS', text: 'Configure a binfmt rule to launch classic PRGs through para.tos on ARM and x32. ParaTOS handles staged Pexec, passes native launches to Pexecve and uses the host directory descriptor interface.' },
      { title: 'OrthoTOS on m68k', text: 'The same repository builds ortho.tos, which runs classic PRG instructions on the native m68k CPU in a protected process. It dispatches legacy GEMDOS calls through libcmpt where applicable and routes classic AES, VDI and selected Line-A operations to the matching native libraries.', source: { label: 'PRG interpreter setup in the Programmer’s Reference', url: 'https://docs.ptos.dev/os-variants/ptos/prg-interpreters/' } },
      { title: 'Guest GEM on ARM and x32', text: 'With PARATOS_GUEST_AES enabled, para.tos embeds libaes.img, a fixed-address m68000 AES build. AES objects and callbacks run in the emulator. ParaTOS translates guest VDI parameters and bitmaps for native libvdi.so and connects the guest windows and input to CUIS. This path ran the original m68k GFA-Basic Editor from x32 EmuDesk.', source: { label: 'ParaTOS native backend and guest AES setup', url: 'https://github.com/SapionAps/ParaTos/blob/5cee4142dcc07f66e2ec77b88e949139b1692a30/host/ptos/README.txt#classic-gem-applications' } },
    ],
  },
  {
    slug: 'toolchain', group: 'projects', name: 'pTOS toolchain', category: 'Subproject',
    tagline: 'The tools to build what comes next.',
    summary: 'GCC, GNU Binutils and a C SDK for pTOS applications and freestanding kernels on m68k, ARM and x86-64.',
    repository: 'https://github.com/kelihlodversson/pTOS-toolchain',
    sections: [
      { title: 'A shared development kit', text: 'The pTOS toolchain brings together target-specific GCC and GNU Binutils builds, libgcc, pt/libc headers and libraries, and program startup objects. It provides a consistent starting point for building native C applications and the operating-system kernel.' },
      { title: 'Three target families', text: 'The SDK covers m68k ELF32 and MiNT PRG+ELF, ARM hard-float ELF32, and x32 for applications on x86-64. The x86-64 toolchain also provides an LP64 mode for freestanding kernel work. Match the target calling convention to the libraries and startup objects used by the application.' },
      { title: 'Ready to install', text: 'The stable SDK is available through the signed pTOS APT repository on Ubuntu and a Homebrew tap on macOS. Install all three targets together or choose a single SDK below. Source builds remain available for custom compiler versions.' },
      {
        title: 'C++20 on m68k, ARM and x32',
        text: 'SDK v1.0.5 ships optional Debian packages for hosted C++20 with static libstdc++, exception handling and global initialization. The base SDK supports freestanding C++.',
        source: { label: 'Hosted C++20 build instructions', url: 'https://github.com/kelihlodversson/pTOS-toolchain/blob/v1.0.5/README.md#compile-hosted-c20' },
      },
      {
        title: 'Native file descriptors',
        text: 'The pTOS 1.0 descriptor ABI uses signed 32-bit file descriptors on m68k, ARM and x32. Native applications keep the usual GEMDOS function names and must be rebuilt with a matching pt/libc SDK. Classic TOS and MiNT binaries running through OrthoTOS or ParaTOS retain the legacy GEMDOS calling convention and can use file descriptors up to 32767.',
        source: { label: 'Native GEMDOS descriptor ABI and migration details', url: 'https://github.com/kelihlodversson/pTOS/pull/1155' },
      },
    ],
  },
  {
    slug: 'pt-libc', group: 'projects', name: 'pt/libc', category: 'Subproject',
    tagline: 'The default C library for native pTOS applications.',
    summary: 'On m68k, ARM and x32, pt/libc supplies the C headers, library functions and startup code that takes a program from launch to main().',
    repository: 'https://github.com/kelihlodversson/pt-libc',
    sections: [
      { title: 'What the SDK links', text: 'The pTOS SDK v1.0.5 compiler supplies the matching startup object and libc.a for regular C application links. For native shared ELF builds, pt/libc also provides libc.so and libcmpt.so, with separate fastcall variants on m68k.' },
      { title: 'Classic Atari applications', text: 'pt/libc grew out of FreeMiNT’s libcmini. The m68k archive supports classic PRGs and falls back to MiNT directory handles or GEMDOS searches when Dreadents is unavailable, and to Pexec when Pexecve is unavailable. The shared ELF library and ARM and x32 archives use the native directory and launch APIs directly.' },
      { title: 'Native directories and legacy bindings', text: 'The library reads batches of UTF-8 directory records through Dreadents. A forked child that inherits a directory receives an independent position starting at the same entry. OrthoTOS uses libcmpt.so to implement classic MiNT directory and GEMDOS DTA calls in userspace.', source: { label: 'pt/libc directory searches and runtime conventions', url: 'https://github.com/kelihlodversson/pt-libc/blob/2ea52d21c251d142b964612d72c60cca3f94010b/README.md#directory-searches' } },
      { title: 'Migrating from libcmini', text: 'Change explicit archive references from libcmini.a to libc.a and linker options from -lcmini to -lc. For shared builds, install the matching libraries next to LD.SO in the target’s GEMSYS library directory.' },
    ],
  },
  {
    slug: 'rcs', group: 'apps', name: 'RCS', category: 'Related app',
    tagline: 'Building the pieces of a GEM interface.',
    summary: 'Porting and developing the Resource Construction Set: a native editor for GEM dialogs, menus, alerts and icons.',
    repository: 'https://github.com/kelihlodversson/rcs',
    sections: [
      { title: 'Resource Construction Set', text: 'RCS edits the resource trees that give GEM applications their dialogs, menus, alerts and icons, saving them as .RSC files with companion object-name files. This project ports the original Digital Research code released by Caldera using GEMlib bindings and the C runtime for each target.' },
      { title: 'A port, and a foundation for more', text: 'The work goes beyond rebuilding the original editor. A separate resource library reads and writes classic Atari resource files using native in-memory objects. The host-side rcs-cli tool can inspect, convert and edit resources, including importing and exporting icon and bitmap data. Migration of the GUI to the new resource model is ongoing.' },
      { title: 'Current status', text: 'The repository provides m68k, ARM and x32 build targets. Loading, merging, saving and the monochrome image editor have been exercised on m68k and ARM under pTOS. The port remains unfinished: colour icon variants are preserved with limitations but cannot yet be viewed or edited in colour, and the GUI still uses the older arena-based resource representation.' },
      {
        title: 'x32 integration',
        text: 'The native x32 build uses GEMlib with shared libaes, libvdi and pt/libc. The QEMU regression opens, edits, saves and reopens resources on EmuDesk and compares a saved resource against golden output. It also exercises toolbar redraws, popups and the icon editor.',
        source: { label: 'RCS x32 build and regression test', url: 'https://github.com/kelihlodversson/rcs/pull/45' },
      },
    ],
  },
  {
    slug: 'typeshelf', group: 'apps', name: 'TypeShelf', category: 'Related app',
    tagline: 'A closer look at your fonts.',
    summary: 'A Font Book style viewer for GEM, with family browsing, samples, character previews and scalable-font installation.',
    repository: 'https://github.com/kelihlodversson/TypeShelf',
    sections: [
      { title: 'Fonts, at a glance', text: 'TypeShelf groups the fonts installed by VDI/GDOS into families and styles. Browse an icon overview, compare sample text, inspect a list of families or open a specimen with a character preview. Multiple windows and adjustable preview sizes make it easier to explore a font collection.' },
      { title: 'At home in GEM', text: 'TypeShelf uses GEMlib and builds for m68k TOS, EmuTOS and pTOS, as well as ARM and x32 pTOS. It works from the classic 320 × 200 screen size upward. Where GDOS supports scalable fonts, TypeShelf can install TrueType and OpenType files into the configured fonts folder.' },
      {
        title: 'Current development',
        text: 'The native x32 build uses shared libaes, libvdi and pt/libc. Its QEMU test covers TrueType font discovery, sample rendering, overlapping windows and clean exit. The x32 build is available as a CI artifact. Published release archives cover m68k and ARM. Search, font removal, printing and bitmap-font installation remain open work.',
        source: { label: 'TypeShelf x32 build and test scope', url: 'https://github.com/kelihlodversson/TypeShelf/pull/69' },
      },
    ],
  },
];
