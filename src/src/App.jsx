
import React, { useState } from 'react';

export default function App() {
  const [lang, setLang] = useState('ht');
  const [service, setService] = useState('taxi');

  const [form, setForm] = useState({
    name: '',
    phone: '',
    pickup: '',
    destination: '',
    date: '',
    time: '',
    details: ''
  });

  const t = {
    ht: {
      slogan: 'Ou ale, nou mennen w. Ou voye, nou livre.',
      taxi: 'Taksi prive',
      delivery: 'Livrezon',
      title: 'Ki sèvis ou bezwen?',
      name: 'Non ou konplè',
      phone: 'Nimewo telefòn ou',
      pickup: 'Kote n ap vin chèche w?',
      destination: 'Ki kote ou prale?',
      date: 'Dat sèvis la',
      time: 'Lè sèvis la',
      details: 'Lòt detay (si genyen)',
      send: 'Voye demann mwen an sou WhatsApp',
      note: 'N ap kontakte w pou konfime sèvis la.',
      areas: 'Zòn sèvis: Petyonvil • Dèlma • Taba ak anviwon yo',
      parcel: 'Ki sa ou vle fè livre?'
    },
    fr: {
      slogan: 'Vous partez, nous vous conduisons. Vous envoyez, nous livrons.',
      taxi: 'Taxi privé',
      delivery: 'Livraison',
      title: 'Quel service souhaitez-vous ?',
      name: 'Votre nom complet',
      phone: 'Votre numéro de téléphone',
      pickup: 'Adresse de départ ou de ramassage',
      destination: 'Adresse de destination',
      date: 'Date du service',
      time: 'Heure du service',
      details: 'Autres détails (facultatif)',
      send: 'Envoyer ma demande sur WhatsApp',
      note: 'Nous vous contacterons pour confirmer le service.',
      areas: 'Zones desservies : Pétion-Ville • Delmas • Tabarre et environs',
      parcel: 'Que souhaitez-vous faire livrer ?'
    }
  };

  const text = t[lang];

  function update(field, value) {
    setForm({ ...form, [field]: value });
  }

  function sendRequest(number) {
    if (!form.name || !form.phone || !form.pickup || !form.destination) {
      alert(lang === 'ht'
        ? 'Tanpri ranpli tout chan ki obligatwa yo.'
        : 'Veuillez remplir tous les champs obligatoires.');
      return;
    }

    const serviceName = service === 'taxi' ? text.taxi : text.delivery;

    const message = `
ALE VINI EKSPRES
Nouvo demann sèvis

Sèvis: ${serviceName}
Non: ${form.name}
Telefòn: ${form.phone}
Depa / Ramassage: ${form.pickup}
Destinasyon: ${form.destination}
Dat: ${form.date}
Lè: ${form.time}
Detay: ${form.details}
    `;

    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="logo">AV</div>
          <div>
            <h1>ALE VINI <span>EKSPRES</span></h1>
            <p>{text.slogan}</p>
          </div>
        </div>

        <div className="languages">
          <button onClick={() => setLang('ht')}>KREYÒL</button>
          <button onClick={() => setLang('fr')}>FRANÇAIS</button>
        </div>
      </header>

      <main>
        <section className="hero">
          <span className="eyebrow">ALE VINI EKSPRES</span>
          <h2>{text.title}</h2>
          <p>{text.areas}</p>
        </section>

        <section className="booking">
          <div className="service-choice">
            <button
              className={service === 'taxi' ? 'active' : ''}
              onClick={() => setService('taxi')}
            >
              🚕 {text.taxi}
            </button>

            <button
              className={service === 'delivery' ? 'active' : ''}
              onClick={() => setService('delivery')}
            >
              📦 {text.delivery}
            </button>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>
            <label>{text.name} *</label>
            <input
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder={text.name}
              required
            />

            <label>{text.phone} *</label>
            <input
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
              placeholder="+509..."
              required
            />

            <label>{text.pickup} *</label>
            <input
              value={form.pickup}
              onChange={(e) => update('pickup', e.target.value)}
              placeholder={text.pickup}
              required
            />

            <label>{text.destination} *</label>
            <input
              value={form.destination}
              onChange={(e) => update('destination', e.target.value)}
              placeholder={text.destination}
              required
            />

            {service === 'delivery' && (
              <>
                <label>{text.parcel}</label>
                <input
                  value={form.details}
                  onChange={(e) => update('details', e.target.value)}
                  placeholder={text.parcel}
                />
              </>
            )}

            <div className="two-fields">
              <div>
                <label>{text.date}</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => update('date', e.target.value)}
                />
              </div>

              <div>
                <label>{text.time}</label>
                <input
                  type="time"
                  value={form.time}
                  onChange={(e) => update('time', e.target.value)}
                />
              </div>
            </div>

            {service === 'taxi' && (
              <>
                <label>{text.details}</label>
                <textarea
                  value={form.details}
                  onChange={(e) => update('details', e.target.value)}
                  placeholder={text.details}
                />
              </>
            )}

            <button
              type="button"
              className="submit"
              onClick={() => sendRequest('50937764540')}
            >
              {text.send} — 1
            </button>

            <button
              type="button"
              className="submit second"
              onClick={() => sendRequest('50940178590')}
            >
              {text.send} — 2
            </button>

            <p className="note">{text.note}</p>
          </form>
        </section>
      </main>

      <footer>
        <strong>ALE VINI EKSPRES</strong>
        <p>© 2026 — Tout dwa rezève.</p>
      </footer>
    </div>
  );
}
