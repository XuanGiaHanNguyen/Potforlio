export function WikiSidebar() {
  return (
    <div className="w-48 bg-[#f8f9fa] border-r border-[#a2a9b1] p-4">
      <div className="mb-6">
        <h2 className="font-semibold mb-2">Navigation</h2>
        <ul className="space-y-1">
          <li>
            <a href="#education" className="text-[#0645ad] hover:underline">
              Education
            </a>
          </li>
          <li>
            <a href="#experience" className="text-[#0645ad] hover:underline">
              Experience
            </a>
          </li>
          <li>
            <a href="#projects" className="text-[#0645ad] hover:underline">
              Projects
            </a>
          </li>
          <li>
            <a href="#publications" className="text-[#0645ad] hover:underline">
              Publications
            </a>
          </li>
          <li>
            <a
              href="#technical-skills"
              className="text-[#0645ad] hover:underline"
            >
              Skills
            </a>
          </li>
          <li>
            <a href="#contact" className="text-[#0645ad] hover:underline">
              Contact
            </a>
          </li>
        </ul>
      </div>

      <div className="mb-6">
        <h2 className="font-semibold mb-2">Quick links</h2>
        <ul className="space-y-1">
          <li>
            <a
              href="mailto:hannahnguyeenn@gmail.com"
              className="text-[#0645ad] hover:underline"
            >
              Email
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/nxgiahan/"
              target="_blank"
              rel="noreferrer"
              className="text-[#0645ad] hover:underline"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href="https://github.com/XuanGiaHanNguyen"
              target="_blank"
              rel="noreferrer"
              className="text-[#0645ad] hover:underline"
            >
              GitHub
            </a>
          </li>
          <li>
            <a href="#" className="text-[#0645ad] hover:underline">
              Download resume
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h2 className="font-semibold mb-2">Tools</h2>
        <ul className="space-y-1">
          <li>
            <a href="#" className="text-[#0645ad] hover:underline">
              Print
            </a>
          </li>
          <li>
            <a href="#" className="text-[#0645ad] hover:underline">
              View source
            </a>
          </li>
          <li>
            <a href="#" className="text-[#0645ad] hover:underline">
              Cite this page
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
