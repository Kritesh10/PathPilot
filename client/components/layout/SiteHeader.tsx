import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function SiteHeader() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-md bg-gradient-to-br from-violet-500 to-indigo-500" />
          <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            PathPilot AI
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <button className="text-sm text-muted-foreground hover:text-foreground" onClick={() => scrollTo("how")}>How it works</button>
          <button className="text-sm text-muted-foreground hover:text-foreground" onClick={() => scrollTo("testimonials")}>Testimonials</button>
          <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground">About</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" className="hidden md:inline-flex" onClick={() => scrollTo("assessment")}>
            Try it
          </Button>
          <Button onClick={() => scrollTo("assessment")} className="bg-gradient-to-r from-violet-600 to-indigo-600">
            Start free assessment
          </Button>
        </div>
      </div>
    </header>
  );
}
