import React, { useEffect, useState } from "react";
import Country from "../Country/Country";
import ModalComponents from "../Modal/Modal";
import { Link } from "react-router-dom";
const Home = () => {
  const [countries, setCountries] = useState([]);
  const [show, setShow] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [search, setSearch] = useState("");

  const handleShow = (country) => {
    setSelectedCountry(country);
    setShow(true);
  };
  const handleClose = () => setShow(false);

  useEffect(() => {
    fetch("https://studies.cs.helsinki.fi/restcountries/api/all")
      .then((res) => res.json())
      .then((data) => setCountries(data))
      .catch((err) => console.error(err));
  }, []);
  const filteredCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <div className="d-flex align-middle ">
        <input
          type="text"
          placeholder="Search country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="form-control w-auto mx-auto my-3 outline-none"
        />
        <button className="btn">
          <Link to={"/converter"}>Go to converter</Link>
        </button>
      </div>
      <div className="row">
        {filteredCountries.map((country, index) => (
          <Country country={country} key={index} handleShow={handleShow} />
        ))}
      </div>
      <ModalComponents
        handleClose={handleClose}
        show={show}
        country={selectedCountry}
        length={countries.length}
      />
    </>
  );
};

export default Home;
