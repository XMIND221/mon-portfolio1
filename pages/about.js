import Image from 'next/image'
import profilePic from '../public/profile.jpg'

export default function About() {
  return (
    <div style={{ padding: 20, textAlign: 'center' }}>
      <h1>À propos de moi</h1>
      <Image src={profilePic} alt="Photo de profil" width={200} height={200} />
      <p>Voici une courte description de moi.</p>
    </div>
  );
}
