import { useLayoutEffect, useState } from 'react';
import Header from './components/Header';
import OrderBar from './components/OrderBar';
import { FIRST_PARTS } from './data/site';
import { PAINTS, TRADES } from './data/trades';
import { planFor, sampleAddress } from './lib/order';
import { packSample, readSample } from './lib/share';
import Preview from './preview/Preview';
import { usePreview } from './preview/usePreview';
import Builder from './sections/Builder';
import Nota from './sections/Nota';
import Prices from './sections/Prices';
import Process from './sections/Process';
import Questions from './sections/Questions';
import Works from './sections/Works';

const EMPTY = { chosen: FIRST_PARTS, name: '', trade: TRADES[0].id, paint: PAINTS[0].id };

export default function App() {
  const [order, setOrder] = useState(() => readSample(window.location.hash) ?? EMPTY);
  const preview = usePreview(setOrder);

  const { chosen, name, trade: tradeId, paint } = order;
  const change = (key) => (value) => setOrder((old) => ({ ...old, [key]: value }));
  const setChosen = change('chosen');
  const setName = change('name');

  const trade = TRADES.find((item) => item.id === tradeId);
  const shopName = name.trim() || trade.shop;
  const sample = { name: shopName, address: sampleAddress(shopName), trade };
  const plan = planFor(chosen);
  const link = `${window.location.origin}/${packSample(order)}`;

  useLayoutEffect(() => {
    document.documentElement.dataset.cat = paint;
  }, [paint]);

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
          sample={sample}
          setTrade={change('trade')}
          paint={paint}
          setPaint={change('paint')}
          onPreview={preview.openFrom}
        />
        <Works onPick={setChosen} />
        <Process chosen={chosen} sample={sample} />
        <Prices plan={plan} onPick={setChosen} />
        <Questions />
        <Nota chosen={chosen} name={name} setName={setName} link={link} />
      </main>
      <OrderBar plan={plan} />
      <Preview
        dialogRef={preview.dialogRef}
        open={preview.open}
        chosen={chosen}
        sample={sample}
        plan={plan}
        link={link}
        onClose={preview.close}
      />
    </>
  );
}
