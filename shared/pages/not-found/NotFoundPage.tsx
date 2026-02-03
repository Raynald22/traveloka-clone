import { Container } from "@/shared/components/Container";
import { NotFoundBackground } from "./components/NotFoundBackground";
import { NotFoundCard } from "./components/NotFoundCard";

export function NotFoundPage() {
  return (
    <main className="relative min-h-dvh">
      <NotFoundBackground />

      <Container>
        <div className="flex min-h-dvh items-center justify-center px-4 py-12">
          <NotFoundCard />
        </div>
      </Container>
    </main>
  );
}
