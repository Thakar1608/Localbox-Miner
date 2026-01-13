import { BookOpen } from "lucide-react";

export default function Navbar() {
  return (
    <nav style={{padding:"20px",display:"flex",gap:"10px"}}>
      <BookOpen color="#00e5ff" />
      <h2>Localbox Miner Library</h2>
    </nav>
  );
}
