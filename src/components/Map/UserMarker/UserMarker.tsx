import React from "react";
import { Marker, Popup } from "react-leaflet";
import type { UserMarkerProps } from "../../../types/types";
import styles from "./UserMarker.module.scss";



const UserMarker: React.FC<UserMarkerProps> = ({ user }) => {
  return (
    <Marker position={[user.lat, user.lon]}>
      <Popup>
        <div className={styles.content}>
          <h3 className={styles.name}>{user.name}</h3>
          <p className={styles.label}>Інтереси:</p>
          <div className={styles.tags}>
            {user.interests.map((interest) => (
              <span key={interest} className={styles.tag}>
                {interest}
              </span>
            ))}
          </div>
        </div>
      </Popup>
    </Marker>
  );
};

export default UserMarker;
