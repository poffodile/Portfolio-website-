import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="space-y-4 text-center">
        <h1 className="text-3xl font-bold text-blue-500">Hello, Precious 👋</h1>
        <p className="text-muted-foreground">
          Next.js + TypeScript + Tailwind + shadcn/ui is ready!
        </p>
        <Button>Click Me</Button>
      </div>
    </main>
  );
}
