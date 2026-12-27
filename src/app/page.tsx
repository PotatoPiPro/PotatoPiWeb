import { Container } from "@/components/Container";
import Home from "@/components/Home";

export default async function HomePage({ searchParams }: { searchParams: Promise<{ tag?: string | string[] }> }) {
  const { tag } = await searchParams;
  return (
    <Container>
      <Home tag={typeof tag === "string" ? tag : undefined} />
    </Container>
  );
}
