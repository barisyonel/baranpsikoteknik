import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="py-24">
      <Container className="max-w-xl text-center">
        <p className="eyebrow justify-center">404</p>
        <h1 className="text-section mt-3">Sayfa bulunamadı</h1>
        <p className="text-lede mt-4">
          Aradığınız sayfa taşınmış veya hiç var olmamış olabilir.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/">Anasayfaya dön</Button>
          <Button href="/iletisim" variant="secondary">
            İletişim
          </Button>
        </div>
      </Container>
    </section>
  );
}
