"use client";

export default function ContactForm() {
  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs tracking-wide text-slate-500 uppercase font-medium mb-2">First Name</label>
          <input type="text" className="w-full border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-[#b8902f] transition-colors" placeholder="Jane" />
        </div>
        <div>
          <label className="block text-xs tracking-wide text-slate-500 uppercase font-medium mb-2">Last Name</label>
          <input type="text" className="w-full border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-[#b8902f] transition-colors" placeholder="Smith" />
        </div>
      </div>
      <div>
        <label className="block text-xs tracking-wide text-slate-500 uppercase font-medium mb-2">Work Email</label>
        <input type="email" className="w-full border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-[#b8902f] transition-colors" placeholder="jane.smith@company.com" />
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs tracking-wide text-slate-500 uppercase font-medium mb-2">Organization</label>
          <input type="text" className="w-full border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-[#b8902f] transition-colors" placeholder="Your company" />
        </div>
        <div>
          <label className="block text-xs tracking-wide text-slate-500 uppercase font-medium mb-2">Title</label>
          <input type="text" className="w-full border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-[#b8902f] transition-colors" placeholder="Chief Executive Officer" />
        </div>
      </div>
      <div>
        <label className="block text-xs tracking-wide text-slate-500 uppercase font-medium mb-2">Area of Interest</label>
        <select className="w-full border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-[#b8902f] transition-colors bg-white">
          <option value="">Select a capability...</option>
          <option>Strategy & Growth</option>
          <option>Digital Transformation</option>
          <option>AI & Advanced Analytics</option>
          <option>Operations Excellence</option>
          <option>Organization & Leadership</option>
          <option>Sustainability & ESG</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label className="block text-xs tracking-wide text-slate-500 uppercase font-medium mb-2">How Can We Help?</label>
        <textarea
          rows={5}
          className="w-full border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-[#b8902f] transition-colors resize-none"
          placeholder="Briefly describe your organization and the challenges you're working through..."
        />
      </div>
      <button type="submit" className="w-full py-4 bg-[#0d1830] text-white text-sm font-medium tracking-wide hover:bg-[#1a2d57] transition-colors">
        Submit Inquiry
      </button>
      <p className="text-xs text-slate-400 text-center leading-relaxed">
        All inquiries are treated with complete confidentiality. A senior partner will respond within two business days.
      </p>
    </form>
  );
}
