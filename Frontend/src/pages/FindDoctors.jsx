import { useState } from 'react';
import '../styles/doctors.css';

const images = import.meta.glob('../assets/images/*', { eager: true, query: '?url', import: 'default' });
const specialties = [
  ['General Physician', 'general-physician.png'], ['Dermatology', 'dermatology.png'],
  ['Orthopaedics', 'orthopaedics.jpeg'], ['ENT', 'ent.png'], ['Neurology', 'neurology.png'],
  ['Cardiology', 'cardiology.png'], ['Gastroenterology', 'stomach.png'],
  ['Psychiatry', 'psychology.jpeg'], ['Paediatrics', 'pediatrics.png'],
  ['Endocrinology', 'endocrinology.png']
];

export default function FindDoctors() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('');
  const visible = specialties.filter(([name]) => name.toLowerCase().includes(search.trim().toLowerCase()));
  return <>
    <section className="hero"><h1>Find the Right Doctor for You</h1><input type="search" placeholder="Search by specialty..." value={search} onChange={event => setSearch(event.target.value)} /></section>
    <h2 className="page-title">Browse by Specialties</h2>
    <div className="specialties">{visible.map(([name, image]) => <button className="specialty-card" type="button" key={name} onClick={() => setSelected(name)} style={{ background: 'linear-gradient(to right, #fff7fa, #fdeef2)' }}><img src={images[`../assets/images/${image}`]} alt="" /><p>{name}</p></button>)}</div>
    {!visible.length && <p>No matching specialty found.</p>}
    {selected && <p className="page-title">{selected} selected. Contact us for availability.</p>}
  </>;
}
