import { Link } from 'react-router-dom';

const repoUrl = 'https://github.com/lingfeishengtian/PistachiOS';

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
        PistachiOS is a simple ARM operating system that runs on the Raspberry Pi 3
        using the AArch64 architecture.
      </p>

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
