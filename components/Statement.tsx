import React from 'react';

const Statement: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#0a0a0a] py-32 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.3] text-gray-600">
          At <span className="text-white">E Magical Photo Studio</span>, we specialize in telling 
          <span className="italic text-white hover-trigger transition-colors duration-300"> compelling stories</span>. 
          From the first breath of a newborn to the eternal vows of a wedding, we capture the 
          <span className="text-white hover-trigger transition-colors duration-300"> silence between thoughts</span>.
        </p>
        
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
            {[
                { title: "Storytelling", desc: "We focus on wedding, fashion, maternity, and lifestyle shoots, weaving narratives into every frame we capture." },
                { title: "Experience", desc: "Our friendly team ensures every session is comfortable, allowing for natural, candid moments to unfold effortlessly." },
                { title: "Quality", desc: "High-quality, beautifully edited photos that turn your special moments into a timeless heritage." }
            ].map((item) => (
                <div key={item.title} className="border-t border-white/20 pt-6">
                    <h4 className="text-sm uppercase tracking-widest mb-4">{item.title}</h4>
                    <p className="text-gray-400 font-light leading-relaxed">{item.desc}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Statement;