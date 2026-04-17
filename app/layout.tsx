import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Copa Manager",
  description: "Sistema de gerenciamento de seleções da Copa do Mundo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <head>
        {/* Carregando o Tailwind direto da nuvem para driblar o bloqueio! */}
        <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
      </head>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}