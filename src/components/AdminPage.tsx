import { useState, useEffect } from "react";
import { Copy, Check, Link as LinkIcon, Trash2, Home } from "lucide-react";
import { toast } from "sonner";

interface GeneratedLink {
  id: string;
  name: string;
  url: string;
  date: string;
}

export function AdminPage() {
  const [prefix, setPrefix] = useState("Mr. & Mrs.");
  const [guestName, setGuestName] = useState("");
  const [links, setLinks] = useState<GeneratedLink[]>([]);

  useEffect(() => {
    const savedLinks = localStorage.getItem("wedding_generated_links");
    if (savedLinks) {
      try {
        setLinks(JSON.parse(savedLinks));
      } catch (e) {
        console.error("Failed to parse saved links");
      }
    }
  }, []);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      toast.error("Please enter a guest name");
      return;
    }

    const fullName = `${prefix} ${guestName.trim()}`;
    const url = `${window.location.origin}/?guest=${encodeURIComponent(fullName)}`;
    
    const newLink: GeneratedLink = {
      id: Date.now().toString(),
      name: fullName,
      url,
      date: new Date().toLocaleString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const updatedLinks = [newLink, ...links];
    setLinks(updatedLinks);
    localStorage.setItem("wedding_generated_links", JSON.stringify(updatedLinks));
    setGuestName("");
    toast.success("Link generated successfully!");
  };

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url).then(() => {
      toast.success("Link copied to clipboard!");
    });
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear all generated links?")) {
      setLinks([]);
      localStorage.removeItem("wedding_generated_links");
      toast.success("All links cleared");
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFAF7] text-[#2C302E] p-6 md:p-12 font-sans selection:bg-[#D4AF37]/20">
      <div className="max-w-3xl mx-auto">
        <header className="flex justify-between items-center mb-10 border-b border-[#D4AF37]/30 pb-6">
          <div>
            <h1 className="text-3xl font-serif text-[#4A5D4E] uppercase tracking-widest flex items-center gap-3">
              <LinkIcon className="text-[#D4AF37]" /> Link Generator
            </h1>
            <p className="text-[#5A6344] mt-2 font-serif italic text-lg">
              Generate personalized invitation links for your guests
            </p>
          </div>
          <a
            href="/"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37] text-[#5A6344] hover:bg-[#D4AF37]/10 transition-colors font-serif text-sm uppercase tracking-wider"
          >
            <Home size={16} /> View Invite
          </a>
        </header>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Form Section */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#D4AF37]/20">
              <h2 className="text-xl font-serif text-[#4A5D4E] uppercase tracking-widest mb-6">Create Link</h2>
              <form onSubmit={handleGenerate} className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 uppercase tracking-wider text-xs">
                    Select Prefix
                  </label>
                  <select
                    value={prefix}
                    onChange={(e) => setPrefix(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FCFAF7] border border-[#D4AF37]/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 transition-all text-gray-800"
                  >
                    <option value="Mr. & Mrs.">Mr. & Mrs.</option>
                    <option value="Mr.">Mr.</option>
                    <option value="Mrs.">Mrs.</option>
                    <option value="Ms.">Ms.</option>
                    <option value="Miss">Miss</option>
                    <option value="Dr.">Dr.</option>
                    <option value="Rev.">Rev.</option>
                    <option value="Prof.">Prof.</option>
                    <option value="To the family of">To the family of</option>
                    <option value="">No Prefix</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 uppercase tracking-wider text-xs">
                    Guest Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. John Doe"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FCFAF7] border border-[#D4AF37]/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 transition-all text-gray-800 placeholder-gray-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 mt-4 bg-gradient-to-r from-[#D4AF37] to-[#AA8220] hover:to-[#8a5a19] text-white rounded-xl font-serif text-sm uppercase tracking-widest font-bold shadow-md hover:shadow-lg transition-all"
                >
                  Generate Link
                </button>
              </form>
            </div>
          </div>

          {/* List Section */}
          <div className="md:col-span-3">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#D4AF37]/20 min-h-[400px] flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-serif text-[#4A5D4E] uppercase tracking-widest">
                  Recently Generated Links
                </h2>
                {links.length > 0 && (
                  <button
                    onClick={handleClearAll}
                    className="text-red-400 hover:text-red-600 p-2 rounded-full hover:bg-red-50 transition-colors"
                    title="Clear All Links"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>

              {links.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-400 py-10">
                  <LinkIcon size={48} className="mb-4 opacity-20" />
                  <p className="font-serif italic text-lg">No links generated yet</p>
                  <p className="text-sm mt-2">Generate a link to see it here</p>
                </div>
              ) : (
                <div className="space-y-4 overflow-y-auto max-h-[500px] pr-2 custom-scrollbar">
                  {links.map((link) => (
                    <div
                      key={link.id}
                      className="p-4 rounded-xl border border-gray-100 bg-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:border-[#D4AF37]/30 transition-colors"
                    >
                      <div>
                        <div className="font-medium text-[#4A5D4E] text-lg">{link.name}</div>
                        <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">{link.date}</div>
                      </div>
                      <button
                        onClick={() => handleCopy(link.url)}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-[#D4AF37]/50 rounded-lg text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all text-sm font-medium"
                      >
                        <Copy size={16} /> Copy
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
