import { Search, Menu } from "lucide-react";

export function WikiHeader() {
  return (
    <div className="bg-white border-b border-[#a2a9b1]">
      <div className="px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <Menu className="w-5 h-5 text-gray-700" />
            <span className="text-2xl font-serif">Wikipedia</span>
          </div>
          <span className="text-sm text-gray-600">
            The free encyclopedia of Han Nguyen
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center border border-[#a2a9b1] rounded px-3 py-1 bg-white">
            <input
              type="text"
              placeholder="Search Wikipedia"
              className="outline-none w-64 bg-transparent"
            />
            <Search className="w-4 h-4 text-gray-500" />
          </div>
          <div className="flex gap-4">
            <a href="#" className="text-[#0645ad] hover:underline">
              Create account
            </a>
            <a href="#" className="text-[#0645ad] hover:underline">
              Log in
            </a>
          </div>
        </div>
      </div>

      <div className="px-6 py-2 border-t border-[#a2a9b1] bg-[#f8f9fa]">
        <div className="flex gap-6">
          <a href="#" className="text-[#0645ad] hover:underline">
            Article
          </a>
          <a href="#" className="text-[#0645ad] hover:underline">
            Talk
          </a>
          <a href="#" className="text-[#0645ad] hover:underline">
            Read
          </a>
          <a href="#" className="text-[#0645ad] hover:underline">
            Edit
          </a>
          <a href="#" className="text-[#0645ad] hover:underline">
            View history
          </a>
        </div>
      </div>
    </div>
  );
}
