import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [showName, setShowName] = useState(false);
  const [showDescription, setShowDescription] = useState(false);

  useEffect(() => {
    // Animate entrance
    setTimeout(() => setShowName(true), 500);
    setTimeout(() => setShowDescription(true), 1500);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-black">
      {/* Animated Name */}
      <div className={`text-6xl md:text-8xl font-bold mb-8 transition-all duration-1000 ease-out ${showName ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        Hunter Han
      </div>
      
      {/* Animated Description */}
      <div className={`text-xl md:text-2xl text-gray-300 max-w-2xl text-center transition-all duration-1000 ease-out delay-300 ${showDescription ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        I’m Hunter, a software engineer building web applications, systems, and tools.
        I enjoy exploring how software works and making it faster, more reliable,
        and easier to use.
      </div>
      
      {/* Navigation */}
      <nav aria-label="Main navigation" className="mt-16 flex flex-wrap justify-center gap-8">
        <Link to="/blog" className="text-blue-400 hover:text-blue-300 transition-colors duration-300">Blog</Link>
        <a href="https://github.com/lingfeishengtian" className="text-blue-400 hover:text-blue-300 transition-colors duration-300">GitHub</a>
        <a href="https://www.linkedin.com/in/hunterhan/" className="text-blue-400 hover:text-blue-300 transition-colors duration-300">LinkedIn</a>
      </nav>
    </div>
  );
};

export default Home;
