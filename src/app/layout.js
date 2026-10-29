import { CounterProvider } from '@/components/CounterContext';
import "./globals.css";



// export default function RootLayout({ children }) {
//   return (
//     <html lang="pl">
//       <body>
//         <header style={{ background: '#f0f0f0', padding: '1rem' }}>
//           <nav>
//             <strong>Moja Aplikacja Szkolna</strong>
//           </nav>
//         </header>
//         <CounterProvider>
//           {children}
//         </CounterProvider>
//         {children}
//       </body>
//     </html>
//   );
// }

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body>
        <CounterProvider>
          {children}
        </CounterProvider>
      </body>
    </html>
  );
}