import { ThemeToggle } from "../theme/components/theme-toggle";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { toast } from "sonner";

export function Welcome() {
  return (
    <main className="flex flex-col items-center gap-12 py-10">
      {/* Header */}
      <header className="w-full max-w-3xl flex items-center justify-between">
        <span className="text-sm text-muted-foreground">
          trash-tauri-template v0.0.1 (probably)
        </span>
        <ThemeToggle />
      </header>

      {/* Main Welcome */}
      <section className="w-full max-w-3xl text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">welcome</h1>
        <p className="text-muted-foreground">
          you are now using a weird tauri template. if you’ve worked with tauri
          before, you’ll probably notice why.
        </p>
        <p className="text-muted-foreground">it works. somehow.</p>
      </section>

      {/* Cards */}
      <section className="w-full max-w-3xl grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>what is this?</CardTitle>
            <CardDescription>no one really knows</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <ul className="list-disc list-inside space-y-1">
              <li>
                tauri + react router v8 (updated) + whatever else was lying
                around. just check the package.json files
              </li>
              <li>some components are here</li>
              <li>you can probably build something decent on top of this</li>
              <li>or not. that’s also valid</li>
            </ul>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>things you can do</CardTitle>
              <CardDescription>
                try pressing buttons. carefully.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex gap-3 flex-wrap">
              <Button onClick={() => toast.success("it worked. amazing.")}>
                do something
              </Button>
              <Button
                variant="ghost"
                onClick={() => toast("nothing happened (or did it?)")}
              >
                do something else
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>theme</CardTitle>
              <CardDescription>yes, we have that</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <ul className="list-disc list-inside space-y-1">
                <li>toggle it in the top right</li>
                <li>it’s global and shared</li>
                <li>it might persist. no promises</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>next steps</CardTitle>
            <CardDescription>if you’re serious about this</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <ul className="list-disc list-inside space-y-1">
              <li>delete this page (recommended)</li>
              <li>or keep it as a monument</li>
              <li>start building actual features</li>
              <li>question your life choices</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="text-xs text-muted-foreground">
        made with questionable decisions
      </footer>
    </main>
  );
}
