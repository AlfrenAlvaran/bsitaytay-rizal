import Navbar from "@/components/Navbar";
import { ChildProps } from "@/constants";

export default function LandingLayout({ children }: ChildProps) {
  return (
    <div className="h-16">
      <Navbar />
      {children}
      
    </div>
  );
}
