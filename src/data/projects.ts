export const toolchainRepository = 'https://github.com/kelihlodversson/ptOS-toolchain';
export const toolchainRelease = 'v1.0.7';

export const projects = [
  {
    slug: 'paramac', group: 'projects', name: 'ParaMac', category: 'Subproject',
    tagline: 'Classic Macintosh windows on the GEM desktop.',
    summary: 'Run compatible 68k and PowerPC Macintosh applications alongside GEM applications on ptOS.',
    repository: 'https://github.com/kelihlodversson/paraMac',
    sections: [
      {
        title: 'Macintosh applications on pt/OS',
        text: 'ParaMac uses the ROM-free Macintosh Toolbox and QuickDraw from Executor 2000. Each Macintosh application runs in its own ptOS process. CUIS and CDIS integrate its windows with the GEM desktop and shared menu bar. TeraDesk file associations and a shared text clipboard connect Macintosh and GEM applications.',
        source: { label: 'ParaMac desktop integration', url: 'https://github.com/kelihlodversson/paraMac/blob/master/docs/ptos-m7.md' },
      },
      {
        title: '68k and PowerPC',
        text: 'ParaMac builds for ptOS on x32, ARMv7 and MMU-equipped m68k. On m68k, compatible 32-bit clean Macintosh 68k code can run directly on the CPU. ParaMac uses syn68k to emulate 68k code and PowerCore for PowerPC PEF applications. Compatibility varies with the Toolbox calls and libraries an application uses.',
        source: { label: 'm68k and PowerPC support', url: 'https://github.com/kelihlodversson/paraMac/blob/master/docs/ptos-m9.md' },
      },
      {
        title: 'Build and run',
        text: 'Use the ptOS SDK to build paramac.app for the desktop or paramac-headless.ttp for command-line runs. A MacBinary package can carry both forks of a classic Macintosh application in one file.',
        source: { label: 'ParaMac build instructions', url: 'https://github.com/kelihlodversson/paraMac#building-and-running-on-ptos' },
      },
    ],
  },
  {
    slug: 'paratos', group: 'projects', name: 'ParaTOS', category: 'Subproject',
    tagline: 'A bridge for classic TOS programs.',
    summary: 'Run compatible classic m68k TOS programs on ptOS, Linux and macOS.',
    repository: 'https://github.com/SapionAps/ParaTos',
    sections: [
      { title: 'Classic programs, different hosts', text: 'ParaTOS emulates the m68000 CPU with Musashi and translates guest system calls into host calls. The Linux and macOS backend runs compatible command-line programs. Native ptOS backends cover m68k, ARM and x32. Programs that depend on direct Atari hardware access may be incompatible.' },
      { title: 'Launching PRGs on pt/OS', text: 'Configure a binfmt rule to launch classic PRGs through /BIN/para.tos on m68k, ARM and x32. ParaTOS handles staged Pexec, passes native launches to Pexecve and uses the host directory descriptor interface.' },
      { title: 'Native m68k execution', text: 'ParaTOS runs ordinary PRG instructions on the native m68k CPU in a protected process. It uses Musashi for virtual supervisor intervals such as Supexec, and routes compatible GEMDOS, AES, VDI and Line-A calls to the host interfaces.', source: { label: 'PRG interpreter setup in the Programmer’s Reference', url: 'https://docs.ptos.dev/os-variants/ptos/prg-interpreters/' } },
      { title: 'Guest GEM on ARM and x32', text: 'Build with PTOS_AES_LIBRARY and PTOS_VDI_LIBRARY to bridge classic GEM programs to the host libraries. AES resource trees keep their guest layout, user-defined drawing callbacks execute on the emulated CPU, and native libvdi supplies drawing through the host display stack.', source: { label: 'ParaTOS native backend and guest AES setup', url: 'https://github.com/SapionAps/ParaTos/blob/fc8e751c2ae0355f06efcdd267267f3a2fcad98a/host/ptos/README.txt#classic-gem-applications' } },
    ],
  },
  {
    slug: 'toolchain', group: 'projects', name: 'pt/OS toolchain', category: 'Subproject',
    tagline: 'The tools to build what comes next.',
    summary: 'GCC, GNU Binutils and a C SDK for ptOS applications and freestanding kernels on m68k, ARM and x86-64.',
    repository: toolchainRepository,
    sections: [
      { title: 'A shared development kit', text: 'The ptOS toolchain brings together target-specific GCC and GNU Binutils builds, libgcc, ptLibc headers and libraries, and program startup objects. It provides a consistent starting point for building native C applications and the operating-system kernel.' },
      { title: 'Three target families', text: 'The SDK covers m68k ELF32 and MiNT PRG+ELF, ARM hard-float ELF32, and x32 for applications on x86-64. The x86-64 toolchain also provides an LP64 mode for freestanding kernel work. Match the target calling convention to the libraries and startup objects used by the application.' },
      { title: 'Ready to install', text: 'The stable SDK is available through the signed ptOS APT repository on Ubuntu and a Homebrew tap on macOS. Install all three targets together or choose a single SDK below. Source builds remain available for custom compiler versions.' },
      {
        title: 'C++20 on m68k, ARM and x32',
        text: 'The Debian release ships optional packages for hosted C++20 with static libstdc++, exception handling and global initialization. The base SDK supports freestanding C++.',
        source: { label: 'Hosted C++20 build instructions', url: `${toolchainRepository}/blob/${toolchainRelease}/README.md#compile-hosted-c20` },
      },
      {
        title: 'Native file descriptors',
        text: 'The ptOS descriptor ABI uses signed 32-bit file descriptors on m68k, ARM and x32. Native applications keep the usual GEMDOS function names and must be rebuilt with a matching ptLibc SDK. Classic TOS and MiNT binaries running through ParaTOS retain the legacy GEMDOS calling convention and can use file descriptors up to 32767.',
        source: { label: 'Native GEMDOS descriptor ABI and migration details', url: 'https://github.com/kelihlodversson/pTOS/pull/1155' },
      },
    ],
  },
  {
    slug: 'pt-libc', group: 'projects', name: 'pt/libc', wordmark: '/pt-libc-wordmark.svg', category: 'Subproject',
    tagline: 'The default C library for native ptOS applications.',
    summary: 'On m68k, ARM and x32, ptLibc supplies the C headers, library functions and startup code that takes a program from launch to main().',
    repository: 'https://github.com/kelihlodversson/ptLibc',
    sections: [
      { title: 'What the SDK links', text: 'The ptOS SDK compiler supplies the matching startup object and libc.a for regular C application links. For native shared ELF builds, ptLibc also provides libc.so and libcmpt.so, with separate fastcall variants on m68k.' },
      { title: 'Classic Atari applications', text: 'ptLibc is the new name of the project’s C library, which was previously published as libcmini and is based on FreeMiNT’s libcmini. The m68k archive supports classic PRGs and falls back to MiNT directory handles or GEMDOS searches when Dreadents is unavailable, and to Pexec when Pexecve is unavailable. The shared ELF library and ARM and x32 archives use the native directory and launch APIs directly.' },
      { title: 'Native directories and legacy bindings', text: 'The library reads batches of UTF-8 directory records through Dreadents. A forked child that inherits a directory receives an independent position starting at the same entry. The native m68k ParaTOS backend uses libcmpt.so to implement classic MiNT directory and GEMDOS DTA calls in userspace.', source: { label: 'ptLibc directory searches and runtime conventions', url: 'https://github.com/kelihlodversson/ptLibc/blob/3a0c19ad6ddd1527986e96f72f2236c65993949d/README.md#directory-searches' } },
      { title: 'Updating builds for pt/libc', text: 'Change explicit archive references from libcmini.a to libc.a and linker options from -lcmini to -lc. For shared builds, install the matching libraries next to LD.SO in the target’s GEMSYS library directory.' },
      { title: 'Current runtime development', text: 'The ptLibc development branch includes executable TLS, native time and thread support, 64-bit file metadata and Unix98 pseudoterminal wrappers. Check the version bundled with your kernel and SDK when using these interfaces.', source: { label: 'ptLibc Programmer’s Reference', url: 'https://docs.ptos.dev/os-variants/ptos/pt-libc/' } },
    ],
  },
  {
    slug: 'pt-term', group: 'projects', name: 'pt/Term', wordmark: '/pt-term-wordmark.svg', category: 'Subproject',
    tagline: 'A terminal emulator for the ptOS desktop.',
    summary: 'A native GEM terminal built on libvterm and ptOS pseudoterminals, with ANSI and Atari VT52 emulation and interactive EmuCON.',
    repository: 'https://github.com/kelihlodversson/ptTerm',
    sections: [
      {
        title: 'Terminal modes and character sets',
        text: 'Each window has its own Terminal and Encoding settings. Terminal offers Auto, ANSI and Atari VT52, including Atari console controls and TosWin2 color extensions. Encoding offers Auto, UTF-8 and Atari ST. New windows start with Auto for both. In Auto, the terminal switches to Atari VT52 when it recognizes an Atari-specific sequence, and the encoding is detected from the first identifiable non-ASCII text.',
        source: { label: 'Terminal and encoding settings', url: 'https://github.com/kelihlodversson/ptTerm#terminal-settings' },
      },
      {
        title: 'PTY sessions',
        text: 'With TOSRUN configured, AES can launch a console program in ptTerm with its original arguments, environment and working directory. When a window is busy, ptTerm opens a new window with its own pseudoterminal in the same process.',
        source: { label: 'Running console programs in ptTerm', url: 'https://github.com/kelihlodversson/ptTerm#run' },
      },
      {
        title: 'Run EmuCON in a window',
        text: 'With TOSRUN set to the path to PTTERM.PRG on a compatible ptOS build, launch EMUCON.TOS from EmuDesk. ptOS routes EmuCON’s BIOS console input and output through the window’s PTY. Auto selects Atari VT52 for a routed EmuCON launch and filters arrow escape sequences during raw input for compatibility with the BIOS editor. Choose ANSI or Atari VT52 to pass the corresponding arrow sequences to raw-mode programs started from EmuCON.',
        source: { label: 'EmuCON launch instructions', url: 'https://github.com/kelihlodversson/ptTerm#run' },
      },
      {
        title: 'Job control',
        text: 'Each routed console launch starts a session with its own controlling PTY. The foreground group receives Ctrl-C and Ctrl-Z. Background terminal access, window resize and hangup follow the job-control rules in the matching ptOS build.',
        source: { label: 'ptTerm job control implementation', url: 'https://github.com/kelihlodversson/ptTerm/pull/20' },
      },
      {
        title: 'Builds and testing',
        text: 'The project builds native m68k, ARM and x32 binaries. Ubuntu CI runs the packaged GEM application in QEMU on all three targets. The smoke tests exercise interactive EmuCON, ANSI and Atari VT52 arrow keys in a raw foreground command, and job control.',
        source: { label: 'QEMU smoke tests', url: 'https://github.com/kelihlodversson/ptTerm#qemu-smoke-test' },
      },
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
      { title: 'Current status', text: 'The repository provides m68k, ARM and x32 build targets. Loading, merging, saving and the monochrome image editor have been exercised on m68k and ARM under ptOS. The port remains unfinished: colour icon variants are preserved with limitations but cannot yet be viewed or edited in colour, and the GUI still uses the older arena-based resource representation.' },
      {
        title: 'x32 integration',
        text: 'The native x32 build uses GEMlib with shared libaes, libvdi and ptLibc. The QEMU regression opens, edits, saves and reopens resources on EmuDesk and compares a saved resource against golden output. It also exercises toolbar redraws, popups and the icon editor.',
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
      { title: 'At home in GEM', text: 'TypeShelf uses GEMlib and builds for m68k TOS, EmuTOS and ptOS, as well as ARM and x32 ptOS. It works from the classic 320 × 200 screen size upward. Where GDOS supports scalable fonts, TypeShelf can install TrueType and OpenType files into the configured fonts folder.' },
      {
        title: 'Current development',
        text: 'The native x32 build uses shared libaes, libvdi and ptLibc. Its QEMU test covers TrueType font discovery, sample rendering, overlapping windows and clean exit. The x32 build is available as a CI artifact. Published release archives cover m68k and ARM. Search, font removal, printing and bitmap-font installation remain open work.',
        source: { label: 'TypeShelf x32 build and test scope', url: 'https://github.com/kelihlodversson/TypeShelf/pull/69' },
      },
    ],
  },
];
