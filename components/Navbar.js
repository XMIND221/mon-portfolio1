import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{ padding: 20, textAlign: 'center' }}>
      <Link href="/">Accueil</Link> |{' '}
      <Link href="/about">À propos</Link> |{' '}
      <Link href="/projects">Projets</Link> |{' '}
      <Link href="/contact">Contact</Link>
    </nav>
  );
}
