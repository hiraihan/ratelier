import { useState } from 'react';
import ShareButton from '../components/ShareButton';
import Site from './Site';
import './Preview.css';

/** Halaman contoh dibuka penuh. Isinya baru dibuat saat dibuka. */
export default function Preview({ dialogRef, open, chosen, sample, plan, link, onClose }) {
  const [size, setSize] = useState('laptop');

  return (
    <dialog
      ref={dialogRef}
      className="preview"
      aria-label={`Website contoh ${sample.name}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      {open && (
        <>
          <div className="preview-top">
            <button type="button" className="preview-close" onClick={() => onClose()}>
              Kembali
            </button>
            <fieldset className="preview-size">
              <legend className="hidden-text">Ukuran layar</legend>
              {[
                ['laptop', 'Laptop'],
                ['hp', 'HP'],
              ].map(([id, label]) => (
                <label key={id}>
                  <input type="radio" name="ukuran" value={id} checked={size === id} onChange={() => setSize(id)} />
                  <span>{label}</span>
                </label>
              ))}
            </fieldset>
            <ShareButton link={link} className="preview-share">
              Bagikan
            </ShareButton>
          </div>
          <div className={`preview-device is-${size}`}>
            <p className="page-bar">{sample.address}</p>
            <Site key={sample.trade.id} chosen={chosen} sample={sample} />
          </div>
          <a className="preview-order" href="#nota" onClick={() => onClose(false)}>
            <span>
              <b>{plan.price}</b>
              <small>
                Paket {plan.name}, {plan.time}
              </small>
            </span>
            <b>Pesan website ini</b>
          </a>
        </>
      )}
    </dialog>
  );
}
