import './Good.css';

/** Barang dagangan tiap jenis usaha, digambar di kotak 10 x 8 dan berdiri di garis bawahnya. */
const DRAW = {
  cangkir: (
    <>
      <path className="s2" d="M3.2 1.5c0-.6.7-.6.7-1.3M5.2 1.5c0-.6.7-.6.7-1.3" />
      <path className="s1" d="M7 3.2h.7a1.3 1.3 0 0 1 0 2.6H7" />
      <path className="g1" d="M1.4 2.2H7V6a2 2 0 0 1-2 2H3.4a2 2 0 0 1-2-2z" />
    </>
  ),
  mangkuk: (
    <>
      <path className="s3" d="M5.6 3.4 9.2.4M6.6 3.5 9.8 1.4" />
      <path className="g2" d="M1.6 3.8c.4-1.9 2-1.7 2.7-1 .8-1.1 2.9-1 3.6 1z" />
      <path className="g1" d="M.8 3.6h8.4a4.2 4.2 0 0 1-2.6 3.7V8H3.4v-.7A4.2 4.2 0 0 1 .8 3.6z" />
    </>
  ),
  roti: (
    <>
      <path className="g1" d="M2 8V4C.6 3.2 1 1 3 1h4c2 0 2.4 2.2 1 3v4z" />
      <path className="g2" d="m3.6 4.4 1.8-.8.9 1.8-1.8.9z" />
    </>
  ),
  kaos: (
    <>
      <path className="g1" d="M3.3.8.6 2.2l1 2.3 1-.4V8h4.8V4.1l1 .4 1-2.3L6.7.8a1.8 1.8 0 0 1-3.4 0z" />
      <path className="g2" d="M2.6 5h4.8v1.1H2.6z" />
    </>
  ),
  celana: (
    <>
      <path className="g1" d="M2.6.4h4.8L8.2 8H5.7L5 3.2 4.3 8H1.8z" />
      <path className="g2" d="M2.6.4h4.8l.1 1.1h-5z" />
    </>
  ),
  tas: (
    <>
      <path className="s3" d="M3.3 3.6V2.3a1.7 1.7 0 0 1 3.4 0v1.3" />
      <path className="g1" d="M1.6 3h6.8L9 8H1z" />
      <path className="g2" d="M3.5 4.7h3v1.7h-3z" />
    </>
  ),
  mesin: (
    <>
      <path className="g1" d="M1.4.3h7.2V8H1.4z" />
      <circle className="g2" cx="5" cy="4.9" r="2.3" />
      <circle className="g3" cx="5" cy="4.9" r="1.4" />
      <path className="g3" d="M2.1 1h2.2v.7H2.1z" />
    </>
  ),
  lipatan: (
    <>
      <path className="g3" d="M1.9 2.2h6a.9.9 0 0 1 0 1.8h-6z" />
      <path className="g2" d="M1.4 4.2h7a.9.9 0 0 1 0 1.8h-7z" />
      <path className="g1" d="M.9 6.2h8a.9.9 0 0 1 0 1.8h-8z" />
    </>
  ),
  setrika: (
    <>
      <path className="s3" d="M3.4 4C3.6 2 4.6 1.4 6 1.4h1.4L8 4" />
      <path className="g1" d="M.8 8C1 5 3 3.6 5.4 3.6h2.4L9.4 8z" />
      <path className="g2" d="M.9 7h8.2l.3 1H.8z" />
    </>
  ),
  ban: (
    <>
      <circle className="g1" cx="5" cy="4.1" r="3.9" />
      <circle className="g2" cx="5" cy="4.1" r="2.3" />
      <circle className="g3" cx="5" cy="4.1" r=".9" />
    </>
  ),
  kunci: (
    <>
      <path
        className="g1"
        d="M8.1.3 6.9 1.6l.3 1.2 1.2.3L9.7 1.9A2.4 2.4 0 0 1 6.5 4.7L3 8 1.4 6.5l3.7-3.2A2.4 2.4 0 0 1 8.1.3z"
      />
      <circle className="g2" cx="2.6" cy="2.3" r="1.6" />
      <circle className="g3" cx="2.6" cy="2.3" r=".7" />
    </>
  ),
  oli: (
    <>
      <path className="g3" d="M3.3.9h2v2h-2z" />
      <path className="g1" d="M2.3 2.5h5.4V8H2.3z" />
      <path className="g2" d="M2.3 4.1h5.4v2.2H2.3z" />
    </>
  ),
  gunting: (
    <>
      <path className="s1" d="M3.6 5.6 6.8.4M6.4 5.6 3.2.4" />
      <circle className="s1" cx="2.9" cy="6.5" r="1.1" />
      <circle className="s1" cx="7.1" cy="6.5" r="1.1" />
      <circle className="g2" cx="5" cy="3.4" r=".5" />
    </>
  ),
  sisir: (
    <>
      <path
        className="g1"
        d="M.8 2.6h8.4v2H8.7V8H8V4.6h-.6V8h-.7V4.6h-.6V8h-.7V4.6h-.7V8H4V4.6h-.6V8h-.7V4.6h-.6V8h-.7V4.6H.8z"
      />
      <path className="g2" d="M1.6 3.2h6.8v.6H1.6z" />
    </>
  ),
  botol: (
    <>
      <path className="g3" d="M4.2.4h1.6v2.8H4.2z" />
      <path className="g1" d="M2.9 2.9h4.2V8H2.9z" />
      <path className="g2" d="M2.9 4.4h4.2v1.9H2.9z" />
    </>
  ),
};

export default function Good({ id, ...place }) {
  return (
    <svg className="good" viewBox="0 0 10 8" aria-hidden="true" {...place}>
      {DRAW[id]}
    </svg>
  );
}
