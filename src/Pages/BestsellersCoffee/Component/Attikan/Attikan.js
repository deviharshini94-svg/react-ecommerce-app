import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import React, { Component } from "react";
class Attikan extends Component {
  state = {
    image: "https://bluetokaicoffee.com/cdn/shop/files/1Attikan_Front.jpg?v=1705993721&width=1800"
  }
  render() {
    const ChangePic = () => {
      this.setState({
        image: "https://bluetokaicoffee.com/cdn/shop/files/1Attikan_Front.jpg?v=1705993721&width=1800"
      });
    };

    const ChangePic1 = () => {
      this.setState({
        image: "https://bluetokaicoffee.com/cdn/shop/files/Attikan-estate-spider-Web_1800x1800.jpg?v=1734956564"
      });
    };

    const ChangePic2 = () => {
      this.setState({
        image: "https://bluetokaicoffee.com/cdn/shop/files/Attikan-estate-Back_1800x1800.jpg?v=1734956582",
      });
    };
    return (
      <>
        <Container>
          <Row className="justify-content-md-center">
            <Col xs lg="2">
              <Row className='py-3'><img className="w-50" src={require("../../../../assets/images/best2.webp")} alt="" onClick={ChangePic} /></Row>
              <Row className='py-3'><img className="w-50" src={require("../../../../assets/images/attikan2.avif")} alt="" onClick={ChangePic1} /></Row>
              <Row className='py-3'><img className="w-50" src={require("../../../../assets/images/attikan3.avif")} alt="" onClick={ChangePic2} /></Row>
            </Col >

            <Col lg="4">
              <img src={this.state.image} alt="" className="w-100 img-fluid" />
            </Col>

            <Col lg="5">
              <p className='text-UpperCase font-varele pt-4 fs-5'>Medium Dark Roast</p>
              <h1 className='fonts-style'>Attikan Estate</h1>
              <p className='font-style fw-bold fs-3'>Rs.540</p>
              <p className='font-varele'>SIZE</p>
              <hr></hr>
              <div className='d-flex justify-content-between align-items-center'>
                <p className='font-varele'>250g</p>
                <p className='fs-4'>+</p>
              </div>
              <div className='d-flex justify-content-between font-varele'>
                <p>GRIND</p>
                <p className='text-info'>GRIND GUIDE</p>
              </div>
              <hr></hr>
              <div className='d-flex justify-content-between align-items-center'>
                <p className='font-varele'>Whole Bean</p>
                <p className='fs-4'>+</p>
              </div>
              <div className="border border-primary mb-3">
  <div className="row g-0 align-items-center">
    {/* Left Column: Quantity Controls (- 4 +) */}
    <div className="col-3 border-end border-primary d-flex justify-content-around align-items-center py-2">
      <button type="button" className="btn border-0 fw-bold fs-5 p-0">
        &minus;
      </button>
      <span className="fw-semibold fs-5">4</span>
      <button type="button" className="btn border-0 fw-bold fs-5 p-0">
        +
      </button>
    </div>

    {/* Right Column: Add to Cart */}
    <div className="col-9 py-2">
      <p className="font-varele text-center mb-0 fw-semibold">ADD TO CART</p>
    </div>
  </div>
</div>

              <p className='bg-info py-2 fw-bold text-light text-center fs-5 font-varele'>
                Subscribe and Save upto 20%
              </p>
              <Button variant="dark" size="lg" className='fw-bold font-varele'>
                Buy Now
              </Button>

            </Col>

          </Row>

        </Container>

      </>
    )
  }
}

export default Attikan;