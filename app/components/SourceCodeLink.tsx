import Image from "next/image"
import GithubLogo from "@/app/assets/github_logo.svg"

export function SourceCodeLink({href}: { href: string }) {
  return <a href={href}
            className="block text-center text-xl text-green-700 hover:underline flex justify-center items-center gap-2">
    <Image alt="GitHub logo" src={GithubLogo} className="w-6 h-6"/>
    <div>Source Code</div>
  </a>
}
