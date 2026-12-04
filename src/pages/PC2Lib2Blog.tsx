import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import GithubMarkdownSection from '../components/GithubMarkdownSection';
import { fetchWikiMarkdown } from '../utils/wikiClient';
import { preprocessWikiLinks } from '../utils/wikiMarkdown';

const wikiBaseUrl = 'https://github.com/lingfeishengtian/pc2lib2/wiki';
const wikiSlug = 'Exploring-PC2-Bytecode-and-Decompilation';
const wikiUrl = `${wikiBaseUrl}/${wikiSlug}`;
const markdownUrl = `https://raw.githubusercontent.com/wiki/lingfeishengtian/pc2lib2/${wikiSlug}.md`;

const PC2Lib2Blog = () => {
  const [markdown, setMarkdown] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    fetchWikiMarkdown(markdownUrl)
      .then((content) => {
        if (active) setMarkdown(preprocessWikiLinks(content, wikiBaseUrl));
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link to="/blog" className="text-sm text-blue-300 hover:text-blue-200 transition-colors duration-200">
            ← Back to Blog
          </Link>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-4">pc2lib2</h1>
        <p className="text-gray-300 text-lg mb-8">
          Exploring PC²’s compiled Java classes with Bytecode Viewer to understand
          contest initialization, profile storage, problem data, and persistence—and
          connect those findings to pc2lib2’s automation APIs.
        </p>

        {loading && <p role="status" className="text-gray-400">Loading the wiki write-up...</p>}
        {error && (
          <p role="alert" className="text-gray-300">
            Could not load the write-up right now.{' '}
            <a href={wikiUrl} className="text-blue-400 hover:text-blue-300 underline">
              Read it on GitHub →
            </a>
          </p>
        )}
        {!loading && !error && (
          <GithubMarkdownSection
            title="Exploring PC² Bytecode and Decompilation"
            url={wikiUrl}
            description="A Bytecode Viewer walkthrough from compiled PC² classes to contest automation."
            markdown={markdown}
            wikiBaseUrl={wikiBaseUrl}
          />
        )}
      </div>
    </div>
  );
};

export default PC2Lib2Blog;
