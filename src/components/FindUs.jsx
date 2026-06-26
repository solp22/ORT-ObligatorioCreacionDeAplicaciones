import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css"; // ← tiene que estar acá, no en index.html
import L from "leaflet";
import "./FindUs.css";
import locationPin from "../assets/location.png";

const customIcon = L.divIcon({
  html: `<img src="${locationPin}" style="width: 40px; height: 40px;" />`,
  className: "",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
});

const sucursales = [
  { nombre: "Sephora NYC - 5th Avenue", posicion: [40.7549, -73.984] },
  { nombre: "Sephora LA - Beverly Center", posicion: [34.0753, -118.3688] },
  { nombre: "Sephora Chicago - Michigan Ave", posicion: [41.8966, -87.6241] },
  { nombre: "Sephora Miami - Dadeland Mall", posicion: [25.6874, -80.3114] },
  { nombre: "Sephora Houston - Galleria", posicion: [29.7396, -95.4653] },
  {
    nombre: "Sephora San Francisco - Powell St",
    posicion: [37.7874, -122.4082],
  },
  {
    nombre: "Sephora Las Vegas - Caesars Palace",
    posicion: [36.1163, -115.1745],
  },
  { nombre: "Sephora Seattle - Pacific Place", posicion: [47.6108, -122.3368] },
  {
    nombre: "Sephora Boston - Prudential Center",
    posicion: [42.347, -71.0822],
  },
  { nombre: "Sephora Atlanta - Lenox Square", posicion: [33.8463, -84.362] },
];

function FindUs() {
  return (
    <section className="find-us">
      <h2 className="find-us-title">Find Us</h2>
      <div className="find-us-map">
        <MapContainer
          center={[39.8283, -98.5795]}
          zoom={3}
          scrollWheelZoom={true}
          className="find-us-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png"
          />
          {sucursales.map((sucursal) => (
            <Marker key={sucursal.nombre} position={sucursal.posicion} icon={customIcon}>
              <Popup>{sucursal.nombre}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </section>
  );
}

export default FindUs;
