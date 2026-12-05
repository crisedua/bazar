import { ArrowUp, MapPin, TreePine, Truck } from 'lucide-react';
import './map.css';

const standPositions = [
  [1, 1, 6], [2, 1, 5], [3, 1, 4], [4, 1, 3], [5, 1, 2], [6, 1, 1],
  [7, 3, 5], [8, 3, 3], [9, 3, 2],
  [10, 5, 1], [11, 5, 2], [12, 5, 3], [13, 5, 4], [14, 5, 5], [15, 5, 6],
];

export default function MarketMap({ vendors, onSelect, located }) {
  const vendorsByStand = new Map(vendors.filter((vendor) => vendor.stand).map((vendor) => [Number(vendor.stand), vendor]));

  return (
    <section className="market-map" id="mapa" aria-labelledby="mapa-titulo">
      <div className="market-map__layout">
        <div className="market-map__intro">
          <span aria-hidden="true" className="market-map__intro-icon"><MapPin size={22} /></span>
          <h2 id="mapa-titulo">Encuentra cada stand</h2>
          <p>Explora el plano del bazar y selecciona un stand para ver su ficha.</p>
          <ul className="market-map__legend" aria-label="Leyenda del plano">
            <li><span className="market-map__key market-map__key--profile" /> Stand con ficha</li>
            <li><span className="market-map__key" /> Stand pendiente</li>
            <li><span className="market-map__key market-map__key--module" /> Módulo sin número</li>
          </ul>
        </div>

        <figure className="market-map__paper">
          <figcaption className="market-map__caption">Plano del bazar</figcaption>
          <div className="market-map__diagram">
            <span className="market-map__length" aria-label="21 metros">21 m</span>
            <div className="market-map__outline">
              <div className="market-map__truck" aria-label="Carro de 4,5 por 3 metros">
                <Truck size={20} aria-hidden="true" />
                <span>Carro</span>
              </div>
              <div className="market-map__stands">
                {standPositions.map(([stand, column, row]) => {
                  const vendor = vendorsByStand.get(stand);
                  const label = vendor ? `Stand ${stand}, ${vendor.name}${vendor.sample ? ", ficha de ejemplo" : ""}` : `Stand ${stand}, ficha pendiente`;

                  return (
                    <button
                      key={stand}
                      type="button"
                      style={{ gridColumn: column, gridRow: row }}
                      className={`market-map__stand${vendor ? ' market-map__stand--profile' : ''}${located === stand ? ' market-map__stand--located' : ''}`}
                      data-stand={stand}
                      aria-label={label}
                      title={label}
                      onClick={() => onSelect(stand)}
                    >
                      {stand}
                    </button>
                  );
                })}
                <div className="market-map__module" aria-label="Módulo sin número de 2 por 2 metros">2 × 2</div>
              </div>
              <div className="market-map__foot">
                <span className="market-map__entry"><ArrowUp size={15} aria-hidden="true" /> Entrada</span>
              </div>
            </div>
            <div className="market-map__trees" role="img" aria-label="Árboles al costado derecho">
              <TreePine size={26} />
              <TreePine size={20} />
              <TreePine size={23} />
            </div>
            <span className="market-map__width" aria-label="15 metros">15 m</span>
          </div>
        </figure>
      </div>
    </section>
  );
}
