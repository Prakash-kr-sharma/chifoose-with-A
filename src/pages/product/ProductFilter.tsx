import styles from './ProductFilter.module.css';
import { Form, Button, Collapse } from "react-bootstrap";
import React, { useState } from "react";
import { TbArrowsSort } from "react-icons/tb";

const ProductFilter: React.FC = () => {
  const [showMoreColors, setShowMoreColors] = useState(false);
  const [showMoreOccasion, setShowMoreOccasion] = useState(false);
  const [sort, setSort] = useState("");

  // Handle checkbox changes
  const handleCheckbox = (setter: React.Dispatch<React.SetStateAction<string[]>>, values: string[], value: string) => {
    if (values.includes(value)) {
      setter(values.filter((v) => v !== value));
    } else {
      setter([...values, value]);
    }
  };

  return (
    <>
      <div className="container-fluid mb-4">
        <div className="row align-items-center">
          {/* Left side filter toggle */}
          <div className="col-4 d-flex align-items-center">
            <a
              className="filter-icon d-flex align-items-center gap-2 text-decoration-none border rounded"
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
              >
                <path d="M10 18h4v-2h-4v2zm-7-7v2h18v-2H3zm3-5v2h12V6H6z"/>
              </svg>
            </a>
          </div>
          
          {/* Offcanvas Filter */}
          <div className="offcanvas offcanvas-start bg-white" id="offcanvasExample" style={{ height: "100vh" }}>
            <div className="offcanvas-header justify-content-end px-3">
              <button
                type="button"
                className="btn-close text-reset"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>

            <div className="offcanvas-body d-flex flex-column px-4 " style={{
              fontFamily: '"Graphik Webfont", -apple-system, "Helvetica Neue", "Droid Sans", Arial, sans-serif',
              fontSize: "13px",
              lineHeight: "18px",
              color: "rgb(34,34,34)",
              paddingBottom: "2px" // Add padding for footer
            }}>
              {/* Filter Title */}
              <h6 className="fw-semibold mb-4 pb-4 border-bottom border-2 border-dark" style={{ fontSize: "18px", lineHeight: "22px" }}>
                Filter
              </h6>

              {/* Scrollable Filters */}
              <div className='' style={{ flex: 1, overflowY: "auto", paddingRight: "5px" }}>
                {/* All your existing filter content remains exactly the same */}
                {/* Category */}
                <h6 className="fw-semibold fs-small mb-2">Filter by category</h6>
                <Form.Select className="mb-4">
                  <option>T-shirts</option>
                  <option>Shirts</option>
                  <option>Jackets</option>
                </Form.Select>

                {/* Special offers */}
                <h6 className="fw-semibold mb-2">Special offers</h6>
                <Form.Check label="FREE delivery" />
                <Form.Check label="On sale" className="mb-4" />

                {/* Shop Location */}
                <h6 className="fw-semibold mb-2">Shop Location</h6>
                <Form.Check type="radio" label="Anywhere" name="location" />
                <Form.Check type="radio" label="India" name="location" />
                <Form.Check type="radio" label="Custom" name="location" />
                <Form.Control
                  placeholder="Enter location"
                  className="mb-4 mt-1"
                  style={{ width: "40%" }}
                />

                {/* Item format */}
                <h6 className="fw-semibold mb-2">Item format</h6>
                <Form.Check type="radio" label="All" name="format" defaultChecked />
                <Form.Check type="radio" label="Physical items" name="format" />
                <Form.Check
                  type="radio"
                  label="Digital downloads"
                  name="format"
                  className="mb-4"
                />

                {/* Etsy's best */}
                <h6 className="fw-semibold mb-2">Etsy's best</h6>
                <Form.Check label="Etsy's Pick" />
                <Form.Check label="Star Seller ⭐" className="mb-4" />

                {/* Ready to dispatch */}
                <h6 className="fw-semibold mb-2">Ready to dispatch in</h6>
                <Form.Check label="1 day" defaultChecked />
                <Form.Check label="1–3 days" defaultChecked className="mb-4" />

                {/* Price */}
                <h6 className="fw-semibold mb-2">Price (₹)</h6>
                <Form.Check type="radio" label="Any price" name="price" />
                <Form.Check type="radio" label="Custom" name="price" />
                <div className="d-flex gap-2 mt-1 mb-4">
                  <Form.Control type="number" placeholder="Low" />
                  <Form.Control type="number" placeholder="High" />
                </div>

                {/* Colour */}
                <h6 className="fw-semibold mb-2">Colour</h6>
                {["Beige", "Black", "Blue", "Bronze", "Brown"].map((c) => (
                  <Form.Check key={c} label={c} />
                ))}
                <Button
                  variant="link"
                  className="p-0" style={{color: "#94C9D9"}}
                  onClick={() => setShowMoreColors(!showMoreColors)}
                >
                  {showMoreColors ? "- Show less" : "+ Show more"}
                </Button>
                <Collapse in={showMoreColors}>
                  <div>
                    {["Green", "Grey", "Red"].map((c) => (
                      <Form.Check key={c} label={c} />
                    ))}
                  </div>
                </Collapse>

                {/* Occasion */}
                <h6 className="fw-semibold mt-3 mb-2">Occasion</h6>
                {["Anniversary", "Stag party", "Hen party", "Back to school"].map((o) => (
                  <Form.Check key={o} label={o} />
                ))}
                <Button
                  variant="link"
                  className="p-0" style={{color: "#94C9D9"}}
                  onClick={() => setShowMoreOccasion(!showMoreOccasion)}
                >
                  {showMoreOccasion ? "- Show less" : "+ Show more"}
                </Button>
                <Collapse in={showMoreOccasion}>
                  <div>
                    {["Birthday", "Wedding", "Festival"].map((o) => (
                      <Form.Check key={o} label={o} />
                    ))}
                  </div>
                </Collapse>

                {/* Sustainable features */}
                <h6 className="fw-semibold mt-3 mb-2">Sustainable features</h6>
                {["Hemp", "Linen", "Recycled"].map((s) => (
                  <Form.Check key={s} label={s} />
                ))}
              </div>
            </div>

            {/* Footer Buttons - changed to sticky */}
            <div className="sticky-bottom  border-top p-3 ">
              <div className="d-flex justify-content-center gap-4">
                <button type="button" className="btn btn-lg border w-100">Cancel</button>
                <button type="button" className="btn btn-lg w-100" style={{backgroundColor: "#F3A0BA" }}>Apply</button>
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