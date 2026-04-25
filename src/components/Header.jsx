import Image from "next/image";
import logo from "@/assets/logo.png"
import { format } from "date-fns";

export default function Header() {
  return (
    <div className="max-w-4xl mx-auto text-center py-8 space-y-2">
      <Image src={logo} width={300} height={200} alt="Logo"></Image>
      <h2>Journalism Without Fear or Favour</h2>
      <p>{format(new Date(),"EEEE,MMM dd,yyyy")}</p>
    </div>
  );
}