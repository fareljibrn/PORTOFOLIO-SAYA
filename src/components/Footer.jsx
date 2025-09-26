import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full bg-base-200 text-base-content p-4">
      <div className="flex items-center justify-between">
        {/* Text di kiri */}
        <aside className="flex items-center gap-2">
          <span className="font-semibold">PORTOFOLIO SAYA</span>
          <p>© {new Date().getFullYear()}</p>
        </aside>

        {/* Ikon sosial media di tengah */}
        <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-4">
          {/* Instagram */}
          <a
            href="https://instagram.com/fareleraf"
            target="_blank"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              viewBox="0 0 448 512"
            >
              <path d="M224,202.66A53.34,53.34,0,1,0,277.36,256,53.38,53.38,0,0,0,224,202.66Z M224,338a82,82,0,1,1,82-82A82,82,0,0,1,224,338Zm124.71-146.4a19.19,19.19,0,1,1-19.19-19.19A19.19,19.19,0,0,1,348.71,191.6Z"/>
            </svg>
          </a>

          {/* TikTok */}
          <a
            href="https://www.tiktok.com/@user1987902738"
            target="_blank"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 hover:text-black transition"
              fill="currentColor"
              viewBox="0 0 448 512"
            >
              <path d="M448,209.9a210.1,210.1,0,0,1-123.4-39.4v129.7a104.1,104.1,0,1,1-91.4-103.2v83.6a23.1,23.1,0,1,0,46.2,0V6.9h68.4A141.8,141.8,0,0,0,448,148.7Z"/>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
