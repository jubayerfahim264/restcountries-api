import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
import Modal from "react-bootstrap/Modal";
const ModalComponents = ({ show, handleClose, country, length }) => {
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
  function formatArea(area) {
    if (area >= 1_000_000_000) {
      return (area / 1_000_000_000).toFixed(3) + " B km²";
    } else if (area >= 1_000_000) {
      return (area / 1_000_000).toFixed(3) + " M km²";
    } else if (area >= 1_000) {
      return (area / 1_000).toFixed(3) + " K km²";
    } else {
      return area + " km²";
    }
  }
  return (
    <div>
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Total Country in this planet: {length}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {country && country.name && (
            <Card>
              <img
                src={country.flags.svg}
                alt=""
                style={{ height: "100px", width: "200px", margin: "10px auto" }}
              />
              <ListGroup variant="flush">
                <ListGroup.Item>Name: {country.name.common}</ListGroup.Item>
                <ListGroup.Item>Capital: {country.capital}</ListGroup.Item>
                <ListGroup.Item>
                  Area: {formatArea(country.area)}
                </ListGroup.Item>
                <ListGroup.Item>
                  Population: {formatNumber(country.population)}
                </ListGroup.Item>
                <ListGroup.Item>
                  Telephone Code: {country.idd.root}
                </ListGroup.Item>

                <ListGroup.Item>Region: {country.region}</ListGroup.Item>
              </ListGroup>
            </Card>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={handleClose}>
            X
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ModalComponents;
// {
//   country && (
//     <Card>
//       <ListGroup variant="flush">
//         <ListGroup.Item>Name: {country.name.common}</ListGroup.Item>
//         <ListGroup.Item>Capital: {country.capital}</ListGroup.Item>
//         <ListGroup.Item>Area: {country.area}</ListGroup.Item>
//       </ListGroup>
//     </Card>
//   );
// }
