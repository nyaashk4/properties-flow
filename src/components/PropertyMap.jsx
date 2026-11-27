import { YMaps, Map, Placemark } from "@mr-igorinni/react-yandex-maps-fork";
import { Link } from "react-router-dom";

function PropertyMap({ properties }) {
  const center = [55.751244, 37.618423]; // Москва

  return (
    <div
      style={{ marginTop: "30px", borderRadius: "12px", overflow: "hidden" }}
    >
      <YMaps query={{ apikey: "4d311f25-7204-47ca-a53d-8567b81c57ba" }}>
        <Map
          defaultState={{ center, zoom: 10 }}
          style={{ width: "100%", height: "500px" }}
        >
          {properties.map((property) => (
            <Placemark
              key={property.id}
              geometry={[property.lat, property.lng]}
              properties={{
                balloonContent: `
                  <div style="font-family: system-ui">
                    <strong>${property.title}</strong><br/>
                    ${property.price.toLocaleString("ru-RU")} ₽<br/>
                    <a href="/properties/${property.id}">Подробнее</a>
                  </div>
                `,
              }}
              modules={["geoObject.addon.balloon"]}
            />
          ))}
        </Map>
      </YMaps>
    </div>
  );
}

export default PropertyMap;
