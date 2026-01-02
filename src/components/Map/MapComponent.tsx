import { useState, useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";

import L from "leaflet";
import styles from "./MapComponent.module.scss";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import MapFilter from "./MapFilter/MapFilter";
import UserMarker from "./UserMarker/UserMarker";
import MapLoading from "./MapLoading/MapLoading";
import { useUsers } from "../../hooks/useUsers";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const InvalidateSize = () => {
  const map = useMap();
  useEffect(() => {
    setTimeout(() => {
      map.invalidateSize();
    }, 100);
  }, [map]);
  return null;
};

const MapComponent = () => {
  const [filter, setFilter] = useState("");
  const { users: filteredUsers, loading } = useUsers(filter);

  return (
    <div className={styles.container}>
      <MapFilter value={filter} onChange={setFilter} />

      <div className={styles.mapWrapper}>
        {loading ? (
          <MapLoading />
        ) : (
          <MapContainer
            center={[20, 0]}
            zoom={2}
            className={styles.map}
            scrollWheelZoom
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
            <MarkerClusterGroup chunkedLoading>
              {filteredUsers.map((user) => (
                <UserMarker key={user.id} user={user} />
              ))}
            </MarkerClusterGroup>
            <InvalidateSize />
          </MapContainer>
        )}
      </div>
    </div>
  );
};

export default MapComponent;
