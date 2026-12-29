import { useState } from 'react';
import Header from './components/Header';
import OrderBar from './components/OrderBar';
import { FIRST_PARTS } from './data/site';
import { planFor, sampleAddress } from './lib/order';
import Builder from './sections/Builder';
import Nota from './sections/Nota';
import Prices from './sections/Prices';
import Process from './sections/Process';
import Questions from './sections/Questions';
import Works from './sections/Works';

export default function App() {
  const [chosen, setChosen] = useState(FIRST_PARTS);
  const [name, setName] = useState('');
  const shopName = name.trim() || 'Toko Anda';
  const address = sampleAddress(shopName);
  const plan = planFor(chosen);

  return (
    <>
      <a className="skip" href="#rak">
        Langsung ke isi
      </a>
      <Header />
      <main>
        <Builder
          chosen={chosen}
          setChosen={setChosen}
          name={name}
          setName={setName}
          shopName={shopName}
          address={address}
        />
        <Works />
        <Process chosen={chosen} shopName={shopName} address={address} />
        <Prices plan={plan} onPick={setChosen} />
        <Questions />
        <Nota chosen={chosen} name={name} setName={setName} />
      </main>
      <OrderBar plan={plan} />
    </>
  );
}
