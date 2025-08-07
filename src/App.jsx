import Places from "./components/Places";
import Header from "./components/Header";
import { useState, useRef } from "react";
import { AVAILABLE_PLACES } from "./assets/data";
import Modal from "./components/Modal";

export default function App() {
  const [selectedPlaces, setSelectedPlaces] = useState([]);
  const [placeToDelete, setPlaceToDelete] = useState(null);
  const modal = useRef();

  const handleAddPlace = (place) => {
    setSelectedPlaces([...selectedPlaces, place]);
  };

  const handleConfirmation = (place) => {
    setPlaceToDelete(place);
    modal.current.open();
  };

  const handleRemovePlace = () => {
    if (placeToDelete) {
      setSelectedPlaces(selectedPlaces.filter((p) => p.id !== placeToDelete.id));
      setPlaceToDelete(null);
      modal.current.close();
    }
  };
  return (
    <>
      <Modal ref={modal} handleDelete={handleRemovePlace} />
      <Header />
      <Places
        title={"I'd like to visit..."}
        subTitle={"Select the places you would like to visit from below"}
        places={selectedPlaces}
        onSelectPlace={handleConfirmation}
      />
      <Places
        title={"Available Places"}
        places={AVAILABLE_PLACES}
        onSelectPlace={handleAddPlace}
      />
    </>
  );
}
