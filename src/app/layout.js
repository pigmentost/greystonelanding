import './globals.css';

export const metadata = {
  title: 'GREYSTONE — строительство кирпичных домов в Казани и Татарстане',
  description:
    'Строим кирпичные дома под ключ в Казани и Татарстане. Подберём типовой проект или разработаем индивидуальный.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
