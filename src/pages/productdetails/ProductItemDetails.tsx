import { CiStar } from "react-icons/ci";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { FaMapMarkerAlt } from "react-icons/fa";
import { Styles } from "./ProductDetail.module.css";


import { useState } from "react";


const ProductItemDetails:React.FC = () => {

  const [selectedWeight, setSelectedWeight] = useState("500 gm");

  const weights = ["500 gm", "1 kg", "1.5 kg", "2 kg", "3 kg", "4 kg"];




    return(
    <>
      <section className="main-product-list section " id="main_section">
         <div className="tabs  ">

               <div className="row ">
               
                  <div className="col-lg-12 ">
                     <div className="main-className">
                        {/* <div className="free-icon d-flex">
                           <a href="#"> <i className="fa-solid fa-star"></i></a>
                           <a href="#"> <i className="fa-solid fa-star"></i></a>
                           <a href="#"> <i className="fa-solid fa-star"></i></a>
                           <a href="#"> <i className="fa-solid fa-star"></i></a>
                           <a href="#"> <i className="fa-solid fa-star"></i></a>
                           <h6>( 3 customer reviews)</h6>
                        </div> */}

                        {/* Cake-Name */}
                        <div className="main-heading">
                         <h2
  className="fw-semibold fs-4 lh-base"
  style={{
    fontFamily: 'Roboto, sans-serif',
    color: 'rgb(50, 50, 50)'
  }}
>
  Yummylicious Chocolate cake
</h2>
                        </div>
                        {/* Rating and reviews */}
                       <div className="d-flex align-items-center gap-3">
  {/* Green rating box */}
  <div
    className="p-1 text-white d-flex align-items-center justify-content-center"
    style={{
      backgroundColor: '#94C9D9',
      height: '20px',
      width: '50px',
      borderRadius: '4px'
    }}
  >
    <span style={{ display: 'flex', alignItems: 'center', gap: '2px', fontSize: '12px' }}>
      4.7 <CiStar size={12} />
    </span>
  </div>

  {/* Rating text */}
  <div>
    <p
      className="fw-normal"
      style={{
        fontFamily: 'Roboto, sans-serif',
        fontWeight: 400,
        fontSize: '13px',
        color: 'rgb(135, 135, 135)',
        lineHeight: '20px',
        margin: 0
      }}
    >
      Rating and 676 Reviews
    </p>
  </div>
</div>

{/* Price */}

 <div className="d-inline-flex flex-column my-2">
      {/* top row */}
      <div className="d-flex align-items-baseline gap-2">
        <span className="fw-bold" style={{ fontSize: "2.25rem", lineHeight: 1 }}>
          ₹ 549
        </span>

        <span className="text-muted text-decoration-line-through" style={{ fontSize: "1.1rem" }}>
          ₹ 799
        </span>

        <span className="fw-semibold" style={{ color: "#2e7d32", fontSize: "1.05rem" }}>
          31% off
        </span>

        <IoIosInformationCircleOutline 
 size={18} className="text-muted ms-1" />
      </div>

      {/* sub text */}
      <div className="text-muted" style={{ fontSize: ".95rem", marginTop: "-2px" }}>
        Inclusive of all taxes
      </div>
    </div>

    {/* Weight- Details */}

 <div className="mt-3">
      {/* Weight label */}
      <div className="mb-2">
        <span className="fw-semibold">Weight :</span>{" "}
        <a href="#" className="text-primary text-decoration-none">
          Serving Info
        </a>
      </div>

      {/* Weight buttons */}
      <div className="d-flex gap-3 mb-3 flex-wrap">
        {weights.map((weight) => (
          <button
            key={weight}
            className="btn btn-sm"
            style={{
              backgroundColor:
                selectedWeight === weight ? "#94C9D9" : "transparent",
              color: selectedWeight === weight ? "#fff" : "#000",
              border: "1px solid #ccc",
              borderRadius: "6px",
              minWidth: "80px",
            }}
            onClick={() => setSelectedWeight(weight)}
          >
            {weight}
          </button>
        ))}
      </div>

      {/* Options */}
      <div
  className="d-flex align-items-center gap-5"
  style={{
    fontFamily: "'Roboto', sans-serif",
    fontStyle: "normal",
    fontWeight: 400,
    fontSize: "15px",
    lineHeight: "25px",
    color: "rgb(51, 51, 51)",
  }}
>
  {/* Eggless option */}
  <div className="d-flex align-items-center gap-1">
    <input
      type="radio"
      name="option"
      id="eggless"
      style={{
        transform: "scale(1.6)", // make it bigger
        borderRadius: "50%", // ensure circle
        accentColor: "#F3A0BA ", // Bootstrap blue (change if needed)
        marginRight: "5px",
      }}
    />
    <label htmlFor="eggless" className="mb-2">
      Eggless
    </label>
  </div>
  <div className="d-flex align-items-center gap-1">
    <input
      type="radio"
      name="option"
      id="With Egg"
      style={{
        transform: "scale(1.6)", // make it bigger
        borderRadius: "50%", // ensure circle
        accentColor: "#F3A0BA", // Bootstrap blue (change if needed)
        marginRight: "5px",
      }}
    />
    <label htmlFor="eggless" className="mb-2">
      With Egg
    </label>
  </div>

  {/* Heart Shape option */}
  <div
    className="d-flex align-items-center gap-1"
    style={{
      fontFamily: "'Roboto', sans-serif",
      fontStyle: "normal",
      fontWeight: 400,
      fontSize: "15px",
      lineHeight: "25px",
      color: "rgb(51, 51, 51)",
    }}
  >
    <CiHeart size={30} />
    <span>Heart Shape</span>
  </div>
</div>

    </div>


    {/* Message on cake and check delivery */}

<div className="row align-items-center my-4 ">
  {/* Message on Cake */}
  <div className="col-md-5 d-flex" style={{ alignItems: "stretch" }}>
    <input
      type="text"
      className="form-control"
      placeholder="Message on cake"
      style={{
        borderRadius: "6px",
        height: "100%",
        paddingLeft: "10px",
        padding: "12px 10px",
        marginTop: '13px'
      }}
    />
  </div>

  {/* Pincode + Check */}
  <div className="col-md-5 d-flex" style={{ alignItems: "stretch" }}>
    <div style={{ position: "relative", flex: 1 }}>
      <FaMapMarkerAlt
        style={{
          position: "absolute",
          top: "50%",
          left: "10px",
          transform: "translateY(-50%)",
          color: "#555",
        }}
      />
      <input
        type="text"
        className="form-control"
        placeholder="Enter pincode to check delivery"
        style={{
          paddingLeft: "35px",
          borderTopRightRadius: "0",
          borderBottomRightRadius: "0",
          height: "100%",
        }}
      />
    </div>
    <button
      className="btn"
      style={{
        backgroundColor: "#FDA0BD",
        color: "white",
        borderTopLeftRadius: "0",
        borderBottomLeftRadius: "0",
      }}
    >
      Check
    </button>
  </div>
</div>

   
                      
                        
                      <div
  className="main-btn mb-3  d-flex align-items-center "
  style={{ height: "70px", gap: '40px' }} // or minHeight
>
  <div
    className="border rounded d-flex justify-content-center align-items-center "
    style={{ width: "70px", height: "50px", fontSize: "50px" }}
  >
    <CiHeart />
  </div>

  <div className="border rounded fw-medium text-white fs-5 lh-lg d-flex justify-content-center align-items-center" style={{ width: "140px", height: "50px", backgroundColor:"#FDA0BD" }}>
    <a className="fw-medium text-white fs-5 lh-lg text-decoration-none " href="#">Buy Now</a>
  </div>
 <div className="border rounded fw-medium text-white fs-5 lh-lg d-flex justify-content-center align-items-center" style={{ width: "140px", height: "50px", backgroundColor:"#94C9D9" }}>
    <a className="fw-medium text-white fs-5 lh-lg text-decoration-none  px-2" href="#">Add To Cart</a>
  </div>
  
    <div className=" d-flex justify-content-center align-items-center" >
      <input type="date" placeholder="Select Delivery Date" className="p-3" style={{ width: "150px", height: "50px" }} />
  
  </div>
</div>

{/* Available offers */}
<div>
  <div className="d-flex align-items-center mb-2">
    <i className="bi bi-percent text-danger fs-4 me-2"></i>
    <h5 className="mb-0  fs-5 lh-base" style={{ color:' rgba(4, 4, 4, 1)',  lineHeight: '27px'}}>Available offers</h5>
  </div>
  <ul className="mb-0 ps-3" style={{ listStyleType: "disc" }}>
  <li>Get upto ₹750 Cashback on paying via Mobikwik, minimum order value ₹799 *T&C {" "}   <a href="#" className="text-primary text-decoration-none fw-medium">*T&amp;C</a></li>
  <li>Pay via Paytm UPI to get assured ₹10 – ₹100 cashback + vouchers worth up to ₹2,000 (min order ₹499){" "}
      <a href="#" className="text-primary text-decoration-none fw-medium">*T&amp;C</a></li>
  <li>  Flat ₹100 assured cashback on payments via MobiKwik UPI at Winni, minimum order value ₹799{" "}
      <a href="#" className="text-primary text-decoration-none fw-medium">*T&amp;C</a></li>
   <li>
      Get up to 100 cashback on payments via MobiKwik UPI at Winni, minimum order value ₹699{" "}
      <a href="#" className="text-primary text-decoration-none fw-medium">*T&amp;C</a>
    </li>
     <li>Use Coupon Code: <strong>TRYWINNI</strong> to get 20% off</li>
    <li>Use Coupon Code: <strong>WIN50</strong> to get ₹50 off</li>
</ul>


   
</div>



  <div className="container py-4 product-description">
      <h5 className="fw-bold mb-3">Product Description</h5>

      {/* Product Details */}
      <section className="mb-4">
        <h6 className="fw-semibold">Product Details:</h6>
        <ul>
          <li>Cake Flavour: Truffle</li>
          <li>Shape: Round</li>
          <li>Type of Cake: Cream</li>
          <li>Type of Sponge: Chocolate</li>
          <li>Type of Cream: Chocolate</li>
          <li>Filling in Layers: Dark Chocolate Cream</li>
          <li>Toppings: Red Cherry &amp; Chocolate Garnish</li>
          <li>Net Quantity: 1 Cake</li>
        </ul>
      </section>

      {/* Ingredients */}
      <section className="mb-4">
        <h6 className="fw-semibold">Ingredients:</h6>
        <p>
          Chocolate premix, Refined oil, Breakfast Sugar, Chocolate Truffle
          Base, Dark Chocolate compound, Karonda Cherry, Chocolate Glaze
        </p>
      </section>

      {/* Delivery Information */}
      <section className="mb-4">
        <h6 className="fw-semibold">Delivery Information:</h6>
        <ul>
          <li>
            The image displayed is representative. The actual product may vary
            in shape, size, brand, and colour as per local availability.
          </li>
          <li>
            The delivery time selected is an estimate and depends on the
            products' availability and the location to which the product is to
            be delivered.
          </li>
          <li>It is not possible to reroute the delivery to another address.</li>
          <li>
            This product is delivered by hand and will not be delivered with
            courier products.
          </li>
          <li>A Slight delay might be expected during the Festival Season.</li>
          <li>
            Messages on cards may not be available in a few areas.
          </li>
        </ul>
      </section>

      {/* Care Instructions */}
      <section className="mb-4">
        <h6 className="fw-semibold">Care Instructions:</h6>
        <ul>
          <li>Store cream cakes in a refrigerator.</li>
          <li>
            Fondant cakes should be stored in an air-conditioned environment.
          </li>
          <li>The cake should be consumed within 24 hours.</li>
          <li>
            Slice and serve the cake at room temperature and make sure it is
            not exposed to heat.
          </li>
          <li>
            Sculptural elements and figurines may contain wire supports
            toothpicks or wooden skewers for support.
          </li>
          <li>
            Please check the placement of these items before serving them to
            small children.
          </li>
        </ul>
      </section>

      {/* Note */}
      <section className="mb-4">
        <h6 className="fw-semibold">Note:</h6>
        <p>
          The cake base, cutlery, &amp; accessories used in the image are only
          for representation. They are not delivered with the cake.
        </p>
      </section>

      {/* Extra Description */}
      <p>
        If you are a chocolate lover, the Yummylicious Chocolate Cake by Winni
        is your dream come true. This triple chocolate delight will transport
        your taste buds to heaven. Made with only the finest ingredients, this
        cake makes a perfect centerpiece for birthdays, anniversaries,
        retirement parties, or any other special occasion. The moist chocolate
        sponge of the cake is sandwiched between creamy chocolate and dark
        chocolate cream. Adding to the visual appeal of this are bright red
        cherries and delicate chocolate icing.
      </p>
    </div>

                        <div className="skus-sec mt-4">
                           <div className="sku-sec">
                              <p>SKU:</p>
                              <span>C2546</span>
                           </div>
                           <div className="sku-sec">
                              <p>Category:</p>
                              <span><a href="#">Chicken Pizza</a></span>
                           </div>
                           <div className="sku-sec">
                              <p>Tags:</p>
                              <span><a href="#">Fast Food Grill</a></span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

         </div>
      </section>
    </>
    )}

export default ProductItemDetails;