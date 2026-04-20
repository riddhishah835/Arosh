import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [quote, setQuote] = useState("Loading inspiration...");

  useEffect(() => {
    fetch('https://dummyjson.com/quotes/random')
      .then(res => res.json())
      .then(data => {
        if (data && data.quote) setQuote(`"${data.quote}" - ${data.author}`);
      })
      .catch(() => setQuote(`"Knowledge is the ultimate truth."`));
  }, []);

  return (
    <header className="h-20 px-8 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-peacockGreen/10 sticky top-0 z-10 shadow-sm/50">
      <div className="greeting shrink-0">
        <h3 className="text-lg font-semibold text-gray-800 tracking-wide">Greetings, Scholar.</h3>
      </div>
      <div className="flex items-center gap-6 overflow-hidden">
        <div 
          className="hidden md:block bg-softYellow/30 border border-softYellow/50 px-5 py-2 rounded-full text-sm italic text-yellow-800 shadow-sm truncate max-w-xl" 
          title={quote}
        >
          {quote}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
