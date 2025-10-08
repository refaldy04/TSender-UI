import { ConnectButton } from "@rainbow-me/rainbowkit";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b">
      {/* Left side - Title and GitHub */}
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold">tsender</h1>
        <a
          href="https://github.com/refaldy04/TSender-UI"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <FaGithub size={24} />
        </a>
      </div>

      {/* Right side - Connect button */}
      <div className="flex items-center">
        <ConnectButton />
      </div>
    </header>
  );
}
