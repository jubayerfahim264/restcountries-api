import React from "react";
import "./Country.css";
import Button from "react-bootstrap/Button";

const Country = (props) => {
  function formatNumber(num) {
    if (num >= 1_000_000_000) {
      return (num / 1_000_000_000).toFixed(2) + " B";
    } else if (num >= 1_000_000) {
      return (num / 1_000_000).toFixed(2) + " M";
    } else if (num >= 1_000) {
      return (num / 1_000).toFixed(2) + " K";
    } else {
      return num.toString();
    }
  }

  return (
    <div className="col-12 col-md-6 col-lg-4 ">
      <div className="country">
        <img src={props.country.flags.svg} alt="" className="countryImg" />
        <div className="countryInfo p-2 ms-2">
          <h4 className="headerText">{props.country.name.common}</h4>
          <p className="population">
            Population: {formatNumber(props.country.population)}
          </p>
          <p className="capital">Capital: {props.country.capital}</p>
          <p className="region">Region: {props.country.region}</p>
          <Button
            className="my-3 w-100 counter"
            onClick={() => props.handleShow(props.country)}
          >
            Show details
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Country;
