import "./globals.css";
import { ModalProvider } from "../hooks/useModal";
import Modal from "../components/Modal";

export const metadata = {
  title: "Netmirror",
  description: "Netflix Clone",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-zinc-900 text-white antialiased">
        <ModalProvider>
          {children}
          <Modal />
        </ModalProvider>
      </body>
    </html>
  );
}
