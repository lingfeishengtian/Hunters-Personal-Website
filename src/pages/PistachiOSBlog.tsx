import { Link } from 'react-router-dom';

const repoUrl = 'https://github.com/lingfeishengtian/PistachiOS';

const highlights = [
  {
    title: 'From the first instruction to a C kernel',
    description: 'The boot path starts in AArch64 assembly, configures the CPU to run at exception level EL1, clears the kernel’s zero-initialized data, and sets up a stack before entering C. A custom linker script places the kernel at address 0x80000, and the build produces a freestanding kernel8.img without a standard library.',
    source: 'src/entry.S',
  },
  {
    title: 'Bringing up all four cores',
    description: 'The primary core wakes the other three cores using boot addresses and ARM event instructions. Each core gets its own stack, transitions to EL1, and reports its exception level. Shared initialization flags order the secondary cores’ startup messages, making multicore bring-up visible over the serial console.',
    source: 'src/kernel/main.c',
  },
  {
    title: 'Talking directly to the hardware',
    description: 'Drivers for UART0 and the mini UART configure GPIO pins and serial hardware through memory-mapped registers. Kernel logging is routed through a single character-output hook, and the main loop echoes serial input back to the console—a small, interactive demonstration of the hardware I/O path.',
    source: 'src/kernel/peripherals/uart.c',
  },
  {
    title: 'Interrupts you can inspect',
    description: 'An assembly exception vector table saves and restores general-purpose registers around the C exception handler. A system timer schedules recurring interrupts, while the handler prints CPU register values and the next timer compare value. This exposes the machinery behind an interrupt, from hardware notification to returning to the interrupted code.',
    source: 'src/kernel/exceptions/ivt.S',
  },
];

const PistachiOSBlog = () => (
  <div className="min-h-screen bg-black text-white px-4 py-12">
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <Link to="/blog" className="text-sm text-blue-300 hover:text-blue-200 transition-colors duration-200">
          ← Back to Blog
        </Link>
      </div>

      <h1 className="text-4xl md:text-5xl font-bold mb-4">PistachiOS</h1>
      <p className="text-gray-300 text-lg mb-8">
        PistachiOS is an experimental operating system kernel for the Raspberry Pi 3,
        written in C and AArch64 assembly. It explores what happens before an
        application can run: booting the processor, bringing up CPU cores, talking
        to hardware, and responding to interrupts.
      </p>

      <section className="mb-10" aria-labelledby="inside-pistachios">
        <h2 id="inside-pistachios" className="text-2xl font-semibold mb-5">Inside the kernel</h2>
        <div className="space-y-4">
          {highlights.map((highlight) => (
            <article key={highlight.title} className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-5">
              <h3 className="text-xl font-semibold mb-3">{highlight.title}</h3>
              <p className="text-gray-300 leading-relaxed mb-4">{highlight.description}</p>
              <a href={`${repoUrl}/blob/master/${highlight.source}`} className="text-blue-400 hover:text-blue-300 transition-colors duration-200">
                Explore the source →
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-10" aria-labelledby="running-pistachios">
        <h2 id="running-pistachios" className="text-2xl font-semibold mb-4">A window into the machine</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          The Makefile includes a QEMU target for a Raspberry Pi 3A+ model, with
          serial output connected to the terminal, plus a monitor target for
          inspecting the emulated machine. The kernel’s current behavior centers
          on serial I/O, core initialization, and timer interrupts.
        </p>
        <p className="text-gray-300 leading-relaxed">
          The appeal is seeing the pieces usually hidden beneath an operating
          system: the assembly that prepares a C function to run, the register
          writes that turn a peripheral on, and the saved CPU state that lets an
          interrupt handler return to its caller.
        </p>
      </section>

      <section className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-5">
        <h2 className="text-xl font-semibold mb-3">Explore the project</h2>
        <p className="text-gray-300 mb-5">
          Read the project wiki for more information, or explore the source code on GitHub.
        </p>
        <div className="flex flex-wrap gap-6">
          <a href={`${repoUrl}/wiki`} className="text-blue-400 hover:text-blue-300 transition-colors duration-200">
            Read the wiki →
          </a>
          <a href={repoUrl} className="text-blue-400 hover:text-blue-300 transition-colors duration-200">
            View on GitHub →
          </a>
        </div>
      </section>
    </div>
  </div>
);

export default PistachiOSBlog;
