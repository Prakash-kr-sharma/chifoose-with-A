import styles from './ProductFilter.module.css';

import React, { useState } from "react";
import { TbArrowsSort } from "react-icons/tb";

const ProductFilter: React.FC = () => {
  // State for filters
  const [priceRange, setPriceRange] = useState<string[]>([]);
  const [giftType, setGiftType] = useState<string[]>([]);
  const [personalise, setPersonalise] = useState<string[]>([]);
  const [delivery, setDelivery] = useState<string[]>([]);
  const [sort, setSort] = useState("");

  // Handle checkbox changes
  const handleCheckbox = (setter: React.Dispatch<React.SetStateAction<string[]>>, values: string[], value: string) => {
    if (values.includes(value)) {
      setter(values.filter((v) => v !== value));
    } else {
      setter([...values, value]);
    }
  };

  // Reset all filters
  const resetAll = () => {
    setPriceRange([]);
    setGiftType([]);
    setPersonalise([]);
    setDelivery([]);
    setSort("");
  };

  // Apply filters
  const applyFilters = () => {
    const filters = {
      priceRange,
      giftType,
      personalise,
      delivery,
      sort,
    };
    console.log("Applied Filters 👉", filters);
    alert("Filters applied! Check console.");
  };

  return (
    <>
      <div className="container-fluid  mb-4">
        <div className="row align-items-center">
          {/* Left side filter toggle */}
  <div className="col-4  d-flex align-items-center">
  <a
    className="filter-icon d-flex align-items-center gap-2  text-decoration-none"
    data-bs-toggle="offcanvas"
    href="#offcanvasExample"
    role="button"
    aria-controls="offcanvasExample"
  >
    Filter
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
    >
      <path d="M10 18h4v-2h-4v2zm-7-7v2h18v-2H3zm3-5v2h12V6H6z"/>
    </svg>
  </a>
</div>
          {/* Offcanvas Filter */}
          <div className="offcanvas offcanvas-start" id="offcanvasExample">
            <div className="offcanvas-header justify-content-end">
              <button
                type="button"
                className="btn-close text-reset"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>

            <div className="offcanvas-body d-flex flex-column">
              <h6 className="fw-bold mb-3">Filter</h6>

              {/* Accordion */}
              <div className="accordion border-top flex-grow-1" id="filterAccordion">
                {/* Price */}
                <div className="accordion-item border-0 border-bottom">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed bg-white shadow-none px-0 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapsePrice">
                      Price
                    </button>
                  </h2>
                  <div id="collapsePrice" className="accordion-collapse collapse">
                    <div className="accordion-body px-0">
                      {["0-499","500-999","1000-1499","1500-1999","2000-2499","2500-2999","3000+"]
                        .map((range, idx) => (
                          <div className="form-check" key={idx}>
                            <input
                              className="form-check-input"
                              type="checkbox"
                              id={`p${idx}`}
                              checked={priceRange.includes(range)}
                              onChange={() => handleCheckbox(setPriceRange, priceRange, range)}
                            />
                            <label className="form-check-label" htmlFor={`p${idx}`}>
                              {range}
                            </label>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>

                {/* Gift Type */}
                <div className="accordion-item border-0 border-bottom">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed bg-white shadow-none px-0 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseGift">
                      Gift Type
                    </button>
                  </h2>
                  <div id="collapseGift" className="accordion-collapse collapse">
                    <div className="accordion-body px-0">
                      {["Cakes","Flowers","Others"].map((gift, idx) => (
                        <div className="form-check" key={idx}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`g${idx}`}
                            checked={giftType.includes(gift)}
                            onChange={() => handleCheckbox(setGiftType, giftType, gift)}
                          />
                          <label className="form-check-label" htmlFor={`g${idx}`}>
                            {gift}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Personalise It */}
                <div className="accordion-item border-0 border-bottom">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed bg-white shadow-none px-0 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapsePersonalise">
                      Personalise It
                    </button>
                  </h2>
                  <div id="collapsePersonalise" className="accordion-collapse collapse">
                    <div className="accordion-body px-0">
                      {["Yes","No"].map((opt, idx) => (
                        <div className="form-check" key={idx}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`per${idx}`}
                            checked={personalise.includes(opt)}
                            onChange={() => handleCheckbox(setPersonalise, personalise, opt)}
                          />
                          <label className="form-check-label" htmlFor={`per${idx}`}>
                            {opt}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Delivery Time */}
                <div className="accordion-item border-0 border-bottom">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed bg-white shadow-none px-0 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseDelivery">
                      Delivery Time
                    </button>
                  </h2>
                  <div id="collapseDelivery" className="accordion-collapse collapse">
                    <div className="accordion-body px-0">
                      {["Same Day","Next Day","2-3 Days"].map((time, idx) => (
                        <div className="form-check" key={idx}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`d${idx}`}
                            checked={delivery.includes(time)}
                            onChange={() => handleCheckbox(setDelivery, delivery, time)}
                          />
                          <label className="form-check-label" htmlFor={`d${idx}`}>
                            {time}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Buttons at bottom */}
              <div className="border-top pt-3 mt-3 d-flex justify-content-between">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  style={{ backgroundColor: "#94C9D9" }}
                  onClick={resetAll}
                >
                  Reset
                </button>
                <button
                  type="button"
                  className="btn"
                  style={{ backgroundColor: "#F3A0BA" }}
                  onClick={applyFilters}
                >
                  Apply
                </button>
              </div>
            </div>
          </div>

          {/* Right side Sort */}
          <div className="col-8 text-end">
            <div className="d-inline-block">
              <div style={{ position: "relative", display: "inline-block" }}>
                <TbArrowsSort
                  style={{
                    position: "absolute",
                    left: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    fontSize: "16px",
                    color: "#555",
                    pointerEvents: "none",
                  }}
                />
                <select
                  title="sort"
                  className="form-select"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  style={{ paddingLeft: "30px" }}
                >
                  <option value="">Sort by</option>
                  <option value="1">One</option>
                  <option value="2">Two</option>
                  <option value="3">Three</option>
                </select>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default ProductFilter;
