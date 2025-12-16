import HeaderThree from "../components/header/HeaderOne";
import FooterTwo from "../components/footer/FooterTwo";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <HeaderThree />
      <main className="min-h-screen">{children}</main>
      <FooterTwo />
    </>
  );
}
