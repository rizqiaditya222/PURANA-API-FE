import Navbar from "@/components/layout/Navbar";
import { Main } from "next/document";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-background min-h-screen w-full">
      <Navbar />
    </div>
  );  
}
