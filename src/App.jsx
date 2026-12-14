
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.css";

function App() {
  const poczatkoweDane = [
    { id: 0, alt: "Mak", filename: "obraz1.jpg", category: 1, downloads: 35 },
    { id: 1, alt: "Bukiet", filename: "obraz2.jpg", category: 1, downloads: 43 },
    { id: 2, alt: "Dalmatyńczyk", filename: "obraz3.jpg", category: 2, downloads: 2 },
    { id: 3, alt: "Świnka morska", filename: "obraz4.jpg", category: 2, downloads: 53 },
    { id: 4, alt: "Rotwailer", filename: "obraz5.jpg", category: 2, downloads: 43 },
    { id: 5, alt: "Audi", filename: "obraz6.jpg", category: 3, downloads: 11 },
    { id: 6, alt: "kotki", filename: "obraz7.jpg", category: 2, downloads: 22 },
    { id: 7, alt: "Róża", filename: "obraz8.jpg", category: 1, downloads: 33 },
    { id: 8, alt: "Świnka morska", filename: "obraz9.jpg", category: 2, downloads: 123 },
    { id: 9, alt: "Foksterier", filename: "obraz10.jpg", category: 2, downloads: 22 },
    { id: 10, alt: "Szczeniak", filename: "obraz11.jpg", category: 2, downloads: 12 },
    { id: 11, alt: "Garbus", filename: "obraz12.jpg", category: 3, downloads: 321 },
  ];

  const [zdjecia, setZdjecia] = useState(poczatkoweDane);
                                //destructuring bo useState zwraca [aktualnaWartosc, funkcjaDoZmiany]

  const [kwiaty, setKwiaty] = useState(true);     
  const [zwierzeta, setZwierzeta] = useState(true);
  const [samochody, setSamochody] = useState(true);


  function powieksz(id) {
    setZdjecia(
      zdjecia.map((zdjecie) =>
        zdjecie.id === id
          ? { ...zdjecie, downloads: zdjecie.downloads + 1 }  // w kopii obiektu zmieniamy downloads
          : zdjecie
      )
    );
  }

  return (
    <div className="container-fluid">

      <h1>Kategorie zdjęć</h1>

      <div className="form-check-inline form-switch">
        <input
            className="form-check-input"
            type="checkbox"
            checked={kwiaty}
            onChange={() => setKwiaty(!kwiaty)}
        />
        <label className="form-check-label">Kwiaty</label>
      </div>

      <div className="form-check-inline form-switch">
        <input
            className="form-check-input"
            type="checkbox"
            checked={zwierzeta}
            onChange={() => setZwierzeta(!zwierzeta)}
          />
        <label className="form-check-label">Zwierzęta</label>
      </div>

      <div className="form-check-inline form-switch">
        <input
            className="form-check-input"
            type="checkbox"
            checked={samochody}
            onChange={() => setSamochody(!samochody)}
          />
        <label className="form-check-label">Samochody</label>
      </div>


      <div className="row row-cols-1 row-cols-md-3">

        {zdjecia.map((zdjecie) => {

          if (
            (zdjecie.category === 1 && kwiaty) ||
            (zdjecie.category === 2 && zwierzeta) ||
            (zdjecie.category === 3 && samochody)
          ) {
            return (
              <div className="col text-center mb-3" key={zdjecie.id}>

                <img
                  className="img-fluid rounded m-1"
                  src={`/src/assets/${zdjecie.filename}`}
                  alt={zdjecie.alt}
                />

                <h4>Liczba pobrań: {zdjecie.downloads}</h4>

                <button
                  className="btn btn-success"
                  onClick={() => powieksz(zdjecie.id)}
                >
                  Pobierz
                </button>

              </div>
            );
          }

          return null;  // bo map powinien zwrócić przynajmniej null
        })}

      </div>

    </div>
  );
}

export default App;
