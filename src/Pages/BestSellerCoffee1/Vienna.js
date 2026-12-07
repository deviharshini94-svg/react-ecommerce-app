import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import React, { Component } from "react";
class Vienna extends Component {
  state = {
    image: "https://bluetokaicoffee.com/cdn/shop/files/Vienna-roast-Front.jpg?v=1734956612&width=120"
  }
  render() {
    const ChangePic = () => {
      this.setState({
        image: "https://bluetokaicoffee.com/cdn/shop/files/Vienna-roast-Front.jpg?v=1734956612&width=120"
      });
    };

    const ChangePic1 = () => {
      this.setState({
        image: "https://bluetokaicoffee.com/cdn/shop/files/Vienna-roast-spider-Web.jpg?v=1734956627&width=120"
      });
    };

    const ChangePic2 = () => {
      this.setState({
        image: "https://bluetokaicoffee.com/cdn/shop/files/Vienna-roast-Back.jpg?v=1734956646&width=120",
      });
    };
    return (
      <>
        <Container>
          <Row className="justify-content-md-center">
            <Col xs lg="2">
              <Row className='py-3'><img className="w-50" src={require("../../assets/images/best3.webp")} alt="" onClick={ChangePic} /></Row>
              <Row className='py-3'><img className="w-50" src={require("../../assets/images/attikan3.avif")} alt="" onClick={ChangePic1} /></Row>
              <Row className='py-3'><img className="w-50" src={require("../../assets/images/best2.webp")} alt="" onClick={ChangePic2} /></Row>
            </Col >

            <Col lg="4">
              <img src={this.state.image} alt="" className="w-100 img-fluid" />
            </Col>

            <Col lg="5">
              <p className='text-UpperCase font-varele pt-4 fs-5'>Medium Dark Roast</p>
              <h1 className='fonts-style'>vienni</h1>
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
              <div className='border'>
                

                <p className='font-varele'>ADD TO CART</p>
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

export default Vienna;