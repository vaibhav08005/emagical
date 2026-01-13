import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-black py-20 px-6 min-h-[70vh] flex flex-col justify-between sticky bottom-0 z-0">
      <div className="flex flex-col md:flex-row justify-between items-start gap-10">
        <div className="max-w-md">
           <h2 className="text-xs font-bold uppercase tracking-widest mb-6">Visit Us</h2>
           <address className="not-italic text-lg font-serif mb-6 leading-relaxed">
             Shop No T34, 3rd Floor, Bajaj Galaxy,<br/>
             Canol Road, Chatrapati Nagar,<br/>
             Nanded, Maharashtra 431605
           </address>
           <h2 className="text-xs font-bold uppercase tracking-widest mb-2">Contact</h2>
           <a href="tel:+917041507613" className="block text-xl font-serif hover:opacity-70 transition-opacity hover-trigger">+91 70415 07613</a>
        </div>
        
        <div className="flex flex-col gap-4">
           <h2 className="text-xs font-bold uppercase tracking-widest">Connect</h2>
           <div className="flex gap-8">
            {['Instagram', 'Facebook', 'WhatsApp'].map(social => (
                <a key={social} href="#" className="text-xs uppercase tracking-widest hover:line-through transition-all hover-trigger">{social}</a>
            ))}
           </div>
        </div>
      </div>

      <div className="mt-20">
        <h1 className="font-serif italic text-[12vw] leading-none tracking-tighter text-center opacity-100 whitespace-nowrap">
          E Magical
        </h1>
        <div className="flex justify-between items-end mt-4 text-[10px] uppercase tracking-widest border-t border-black pt-4">
           <span>© 2024 E Magical Photo Studio</span>
           <span>Capturing Life's Magic</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;