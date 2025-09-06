import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-10 grid gap-8 md:grid-cols-2">
        <div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-gradient-to-br from-violet-500 to-indigo-500" />
            <span className="text-lg font-bold tracking-tight">PathPilot AI</span>
          </div>
          <p className="mt-3 max-w-md text-sm text-muted-foreground">
            Personalized AI career advisor that maps your skills, recommends career paths, and prepares you for the evolving job market.
          </p>
        </div>
        <div className="flex items-start justify-start gap-12 md:justify-end">
          <div className="space-y-2">
            <p className="text-sm font-semibold">Company</p>
            <Link to="/about" className="block text-sm text-muted-foreground hover:text-foreground">About</Link>
            <Link to="/privacy" className="block text-sm text-muted-foreground hover:text-foreground">Privacy</Link>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold">Get in touch</p>
            <a href="mailto:mouryapratham52@gmail.com" className="block text-sm text-muted-foreground hover:text-foreground">Contact</a>
          </div>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} PathPilot AI. All rights reserved.
      </div>
    </footer>
  );
}
