export const metadata = {
  title: 'My Portfolio • Phongsakorn',
  description: 'KMUTT Orange Portfolio',
};

import './globals.css'

export default function RootLayout({ children }) {
  return (
    <html lang="th" className="scroll-smooth">
      <body className="bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
