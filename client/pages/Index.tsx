import TestSupabase from "../TestSupabase";
import { useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type CareerPath = {
  id: string;
  title: string;
  blurb: string;
  skills: string[];
  courses: string[];
};

const CAREER_PATHS: CareerPath[] = [
  {
    id: "data-science",
    title: "Data Scientist",
    blurb: "Analyze data, build models, and inform decisions.",
    skills: ["python","pandas","numpy","sql","statistics","ml","machine learning","probability","matplotlib","seaborn","tensorflow","pytorch"],
    courses: ["Intro to Statistics","Practical SQL","ML Foundations","Deep Learning Basics"],
  },
  {
    id: "ai-engineer",
    title: "AI/ML Engineer",
    blurb: "Ship intelligent systems into production.",
    skills: ["python","pytorch","tensorflow","mlops","ml","machine learning","docker","kubernetes","fastapi","aws","gcp","azure","vector db","rag"],
    courses: ["PyTorch for Practitioners","MLOps Fundamentals","Deploying ML APIs"],
  },
  {
    id: "frontend",
    title: "Frontend Engineer",
    blurb: "Build delightful user interfaces.",
    skills: ["javascript","typescript","react","css","html","tailwind","vite","accessibility","testing","jest","vitest"],
    courses: ["Modern React","TypeScript Essentials","Advanced CSS & Tailwind"],
  },
  {
    id: "product-manager",
    title: "Product Manager",
    blurb: "Define vision and ship products that matter.",
    skills: ["roadmapping","user research","analytics","sql","communication","prioritization","experimentation","a/b testing","figma"],
    courses: ["Product Discovery","Metrics & Analytics","Lean Experimentation"],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Analyst",
    blurb: "Protect systems and data from threats.",
    skills: ["networking","linux","python","threat modeling","siem","cloud","aws","gcp","azure","risk","security"],
    courses: ["Networking Basics","Security Fundamentals","Cloud Security"],
  },
  {
    id: "genai-consultant",
    title: "GenAI Consultant",
    blurb: "Apply LLMs to real business problems.",
    skills: ["prompt engineering","llm","openai","rag","vector db","python","typescript","react","zapier","automation","notion"],
    courses: ["Prompt Engineering","RAG Systems","AI for Business Workflows"],
  },
];

const KNOWN_SKILLS = Array.from(new Set(CAREER_PATHS.flatMap(p => p.skills)));

function extractSkills(text: string) {
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\-\s]/g, " ")
    .split(/\s+|,|\n|\//)
    .map(t => t.trim())
    .filter(Boolean);
  const found = new Set<string>();
  for (const t of tokens) {
    if (KNOWN_SKILLS.includes(t)) found.add(t);
    // simple variants
    if (t === "js") found.add("javascript");
    if (t === "ts") found.add("typescript");
    if (t === "a/b") found.add("a/b testing");
    if (t === "ml") found.add("machine learning");
  }
  return Array.from(found);
}

function scorePath(path: CareerPath, skills: string[]) {
  const set = new Set(skills.map(s => s.toLowerCase()));
  const overlap = path.skills.filter(s => set.has(s.toLowerCase())).length;
  const coverage = overlap / Math.max(1, path.skills.length);
  const score = Math.round(100 * (0.6 * Math.min(1, overlap / 6) + 0.4 * coverage));
  return Math.max(5, Math.min(score, 100));
}

export default function Index() {
  const [resume, setResume] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [interests, setInterests] = useState<string[]>([]);
  const [seniority, setSeniority] = useState("Student / Entry");
  const [resultsOpen, setResultsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const allSkills = useMemo(() => {
    const fromResume = extractSkills(resume);
    const merged = Array.from(new Set([...skills, ...fromResume]));
    return merged.slice(0, 50);
  }, [resume, skills]);

  const recommendations = useMemo(() => {
    const scored = CAREER_PATHS.map(p => ({
      path: p,
      score: scorePath(p, allSkills),
    }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
    return scored;
  }, [allSkills]);

  const addSkill = (val: string) => {
    const v = val.trim().toLowerCase();
    if (!v) return;
    setSkills(prev => (prev.includes(v) ? prev : [...prev, v]));
    setSkillInput("");
    inputRef.current?.focus();
  };

  const removeSkill = (v: string) => setSkills(prev => prev.filter(s => s !== v));
  const removeInterest = (v: string) => setInterests(prev => prev.filter(s => s !== v));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResultsOpen(true);
    document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative">
      <TestSupabase />
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_600px_at_80%_-10%,hsl(258_90%_60%/.15),transparent),radial-gradient(800px_400px_at_10%_10%,hsl(262_83%_72%/.18),transparent)]" />
        <div className="container flex flex-col items-center gap-8 py-20 text-center md:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" />
            AI career advisor for students and grads
          </div>
          <h1 className="max-w-4xl bg-gradient-to-b from-foreground to-foreground/80 bg-clip-text text-4xl font-extrabold leading-tight text-transparent sm:text-6xl">
            Map your skills. Find your path. Land the future.
          </h1>
          <p className="max-w-2xl text-balance text-muted-foreground">
            PathPilot AI analyzes your skills and interests to recommend high-potential career paths, with a personalized learning plan to get you job‑ready.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <Button onClick={() => document.getElementById("assessment")?.scrollIntoView({ behavior: "smooth" })} className="h-11 bg-gradient-to-r from-violet-600 to-indigo-600 px-6 text-white">
              Start free assessment
            </Button>
            <Button variant="ghost" onClick={() => document.getElementById("how")?.scrollIntoView({ behavior: "smooth" })}>How it works</Button>
          </div>
          <div className="mt-10 grid w-full max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { k: "+10,000", v: "skills mapped" },
              { k: "92%", v: "report clarity" },
              { k: "3 weeks", v: "avg. to first offer" },
              { k: "Top 5%", v: "learning picks" },
            ].map((s) => (
              <div key={s.v} className="rounded-lg border bg-card/60 p-4 text-left">
                <div className="text-xl font-bold">{s.k}</div>
                <div className="text-xs text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment */}
      <section id="assessment" className="border-t bg-gradient-to-b from-background to-secondary/30">
        <div className="container grid gap-10 py-14 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Your skills profile</h2>
            <p className="mt-2 text-sm text-muted-foreground">Paste your resume or list skills. Add interests to personalize matches.</p>

            <form onSubmit={onSubmit} className="mt-6 space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Resume / Skills</label>
                <Textarea
                  value={resume}
                  onChange={(e) => setResume(e.target.value)}
                  placeholder="Paste resume or bullet skills (e.g., Python, React, SQL, ML, Figma)"
                  className="min-h-[9rem]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Key skills</label>
                <div className="flex flex-wrap gap-2 rounded-md border p-2">
                  {allSkills.map((s) => (
                    <Badge key={s} className="select-none">
                      <span className="mr-2">{s}</span>
                      <button type="button" aria-label={`Remove ${s}`} className="opacity-70 transition hover:opacity-100" onClick={() => removeSkill(s)}>✕</button>
                    </Badge>
                  ))}
                  <Input
                    ref={inputRef}
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === ",") {
                        e.preventDefault();
                        addSkill(skillInput);
                      }
                      if (e.key === "Backspace" && !skillInput && skills.length) {
                        removeSkill(skills[skills.length - 1]);
                      }
                    }}
                    placeholder="Type a skill and press Enter"
                    className="m-1 h-8 w-52 border-0 focus-visible:ring-0"
                  />
                </div>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  {["python","react","sql","typescript","pytorch","figma","prompt engineering"].map(q => (
                    <button key={q} type="button" className="rounded-full border px-2 py-1 text-muted-foreground hover:bg-accent hover:text-foreground" onClick={() => addSkill(q)}>
                      + {q}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Interests</label>
                <div className="flex flex-wrap gap-2 rounded-md border p-2">
                  {interests.map((s) => (
                    <Badge key={s} variant="secondary" className="select-none">
                      <span className="mr-2">{s}</span>
                      <button type="button" aria-label={`Remove ${s}`} className="opacity-70 transition hover:opacity-100" onClick={() => removeInterest(s)}>✕</button>
                    </Badge>
                  ))}
                  <Input
                    onKeyDown={(e) => {
                      const t = (e.target as HTMLInputElement);
                      if (e.key === "Enter" || e.key === ",") {
                        e.preventDefault();
                        const v = t.value.trim();
                        if (v) setInterests(p => (p.includes(v) ? p : [...p, v]));
                        t.value = "";
                      }
                    }}
                    placeholder="e.g., climate, fintech, healthcare"
                    className="m-1 h-8 w-64 border-0 focus-visible:ring-0"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="text-sm font-medium">Seniority</label>
                <div className="inline-flex rounded-md border p-1 text-sm">
                  {["Student / Entry","Junior","Mid","Senior"].map(level => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setSeniority(level)}
                      className={cn(
                        "rounded px-3 py-1 transition",
                        seniority === level ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground",
                      )}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button type="submit" className="h-11 bg-gradient-to-r from-violet-600 to-indigo-600 px-6 text-white">Generate recommendations</Button>
                <Button type="button" variant="ghost" onClick={() => { setResume(""); setSkills([]); setInterests([]); setResultsOpen(false); }}>Reset</Button>
              </div>
            </form>
          </div>

          <div>
            <div className="rounded-2xl border bg-card/60 p-6 shadow-sm">
              <h3 className="text-lg font-semibold">What you'll get</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li>• Top 3 career paths matched to your skills</li>
                <li>• Why each path fits you and what to learn next</li>
                <li>• Curated courses and projects to become job‑ready</li>
                <li>• Recruiter-ready talking points and roadmap</li>
              </ul>
              <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg border bg-background p-3">
                  <div className="text-[10px] uppercase text-muted-foreground">Example</div>
                  <div className="mt-1 font-semibold">AI/ML Engineer</div>
                  <div className="mt-1 h-2 w-full rounded bg-gradient-to-r from-violet-600 to-indigo-600" />
                </div>
                <div className="rounded-lg border bg-background p-3">
                  <div className="text-[10px] uppercase text-muted-foreground">Example</div>
                  <div className="mt-1 font-semibold">Frontend Engineer</div>
                  <div className="mt-1 h-2 w-2/3 rounded bg-gradient-to-r from-violet-600 to-indigo-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="container py-16">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Your top matches</h2>
        {!resultsOpen ? (
          <p className="mt-2 text-sm text-muted-foreground">Fill the assessment to see recommendations.</p>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {recommendations.map(({ path, score }) => (
              <Card key={path.id} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{path.title}</span>
                    <span className="text-sm font-normal text-muted-foreground">{score}% match</span>
                  </CardTitle>
                  <CardDescription>{path.blurb}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div className="h-full bg-gradient-to-r from-violet-600 to-indigo-600" style={{ width: `${score}%` }} />
                  </div>
                  <div className="mb-3 text-xs font-medium uppercase text-muted-foreground">Strengths</div>
                  <div className="flex flex-wrap gap-2">
                    {path.skills
                      .filter((s) => allSkills.includes(s))
                      .slice(0, 6)
                      .map((s) => (
                        <Badge key={s} variant="secondary">{s}</Badge>
                      ))}
                  </div>
                  <div className="mt-5 text-xs font-medium uppercase text-muted-foreground">Suggested next steps</div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    <li>Complete: {path.courses[0]}</li>
                    <li>Build a project applying these skills</li>
                    <li>Prepare 3 STAR stories highlighting achievements</li>
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* How it works */}
      <section id="how" className="border-t bg-secondary/30">
        <div className="container grid gap-6 py-16 md:grid-cols-3">
          {["Map","Match","Mobilize"].map((k, i) => (
            <div key={k} className="rounded-2xl border bg-card/60 p-6 shadow-sm">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white">{i + 1}</div>
              <h3 className="mt-4 text-lg font-semibold">{k}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {i === 0 && "We parse your resume and self‑reported skills to build a truthful, structured skills map."}
                {i === 1 && "We score your fit across careers using transparent criteria, not black‑box hype."}
                {i === 2 && "We give you a focused learning plan and portfolio projects to win interviews."}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="container py-16">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Stories from students</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              q: "I pivoted from biology to data in 8 weeks. The plan kept me focused.",
              a: "Maya, Data Analyst",
            },
            {
              q: "The recommendations felt tailored. I knew exactly what to learn next.",
              a: "Aman, ML Engineer",
            },
            {
              q: "Got my first frontend role—projects aligned with what startups hire for.",
              a: "Luis, Frontend Dev",
            },
          ].map((t) => (
            <blockquote key={t.a} className="rounded-2xl border bg-card/60 p-6 shadow-sm">
              <p className="text-sm">“{t.q}”</p>
              <div className="mt-3 text-xs text-muted-foreground">{t.a}</div>
            </blockquote>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(700px_300px_at_80%_10%,hsl(258_90%_60%/.15),transparent)]" />
        <div className="container flex flex-col items-center gap-4 py-16 text-center">
          <h3 className="text-2xl font-bold">Ready to map your future?</h3>
          <p className="max-w-xl text-sm text-muted-foreground">Start your free assessment and get a personalized plan in minutes.</p>
          <Button onClick={() => document.getElementById("assessment")?.scrollIntoView({ behavior: "smooth" })} className="h-11 bg-gradient-to-r from-violet-600 to-indigo-600 px-6 text-white">Start free assessment</Button>
        </div>
      </section>
    </div>
  );
}
