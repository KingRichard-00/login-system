import { LucideHeart } from "lucide-react";

const Footer = () => {
  return (
    <div className="flex justify-between bg-violet-200 text-violet-400 p-4">
      <div>(this is a dummy site)</div>
      <div>
        Made with{" "}
        <LucideHeart className="text-violet-500 fill-violet-400 inline" /> and
        <a
          href="https:/tailwindcss.com"
          target="_blank"
          className="mx-2 text-violet-600 underline"
        >
          Tailwind CSS
        </a>
      </div>
      <div>Wonderfully created by King Richard</div>
    </div>
  );
};

export default Footer;
