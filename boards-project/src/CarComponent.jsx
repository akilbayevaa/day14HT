import {useState} from "react";

function CarComponent() {
  const [car, setCar] = useState({
    brand: "Toyota",
    model: "Corolla",
    year: 2020,
  });

  const handleBrandChange = (event) => {
      setCar((prevCar) => ({ ...prevCar, brand: event.target.value }));
  };

  const handleModelChange = (event) => {
      setCar((prevCar) => ({ ...prevCar, model: event.target.value }));
  };

  const handleYearChange = (event) => {
    // setCar({ brand: "Toyota", model: "Corolla", year: 2020, year: 2025 });
    //setCar({ ...car, year: event.target.value });
    setCar((prevCar) => ({ ...prevCar, year: event.target.value }));
  };
  return (
    <div>
      <h1>Car Component</h1>
      <p>
        Our car is a {car.brand} {car.model} from {car.year}
      </p>
      <p>
        <label>Brand:</label>
        <input type="text" value={car.brand} onChange={handleBrandChange} />
      </p>
      <p>
        <label>Model:</label>
        <input type="text" value={car.model} onChange={handleModelChange} />
      </p>
      <p>
        <label>Year:</label>
        <input type="number" value={car.year} onChange={handleYearChange} />
      </p>
    </div>
  );
}

export default CarComponent;