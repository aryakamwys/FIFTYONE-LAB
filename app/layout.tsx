import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "@fontsource-variable/plus-jakarta-sans";
import "./style.css";
export const metadata = {
  title: "FIFTYONE LAB | The Science of Glow",
  description: "Jelajahi produk dan panduan perawatan kulit FIFTYONE LAB.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
