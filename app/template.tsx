import { Reveal } from "@/components/animation/reveal";
export default function Template({ children }: { children: React.ReactNode }) {
  return <Reveal>{children}</Reveal>;
}
