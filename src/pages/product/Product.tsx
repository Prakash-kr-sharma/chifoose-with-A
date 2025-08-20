import { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import ProductFilter from "./ProductFilter";
import styles from "./Product.module.css";

const ProductPage: React.FC = () => {
  const [likedItems, setLikedItems] = useState<boolean[]>(Array(12).fill(false));

  return (
    <>
      <section className="choclate-section bg-white pt-2 pb-0">
        <ProductFilter />
      </section>
      <section className="choclate-section bg-white pb-5">
        <div className="container-fluid">
          <div className="row g-3">
            {Array.from({ length: 12 }).map((_, index) => (
              <div className="width-20 " key={index}>
                <div className={styles.chocolateCake}>
                  {/* Top-left badge */}
                  <div className={styles.badge}>Best Seller</div>

                  {/* Heart Icon */}
                  <div
                    className={styles.heartIcon}
                    onClick={() =>
                      setLikedItems(prev =>
                        prev.map((item, i) => (i === index ? !item : item))
                      )
                    }
                    title={likedItems[index] ? "Remove from Wishlist" : "Add to Wishlist"}
                    aria-pressed={likedItems[index]}
                    role="button"
                  >
                    {likedItems[index] ? (
                      <FaHeart style={{ color: "#F3A0BA" }} />
                    ) : (
                      <CiHeart style={{ color: "#94C9D9" }} />
                    )}
                  </div>

                  {/* Rating Badge */}
                  <div className={styles.ratingBadge}>
                    <span>
                      5.0 <i className="fa-solid fa-star"></i>
                    </span>
                  </div>

                  {/* Product image */}
                  <img
                    src="https://nouthemes.net/html/bakery/images/cake/img-cake-12.jpg"
                    alt=""
                    style={{ display: "block", width: "100%", borderRadius: "8px 8px 0 0" }}
                  />

                  {/* Product details */}
                  <div className={styles.productDetails}>
                    <p>Decorated Chocolate Truffle Cake Half Kg Eggless</p>

                    <div className="d-flex justify-content-between align-items-center">
                      <div className={styles.priceInfo}>
                        <span className="fw-bold" style={{ fontSize: "1rem", lineHeight: 1 }}>
                          ₹ 549
                        </span>
                        <span className="text-muted text-decoration-line-through" style={{ fontSize: "0.8rem" }}>
                          ₹ 799
                        </span>
                        <span className="fw-semibold" style={{ color: "#2e7d32", fontSize: "0.7rem" }}>
                          31% off
                        </span>
                      </div>
                      <div>
                        <span style={{ fontSize: "12px" }}>867 Reviews</span>
                      </div>
                    </div>

                    <div className="d-flex mt-1 justify-content-between flex-wrap align-items-center">
                      <div className="today-clases">
                        <p className="m-0">
                          Earliest Delivery:
                          <span>
                            <a href="#">Today</a>
                          </span>
                        </p>
                      </div>
                      <div>
                        <button className={styles.addToCartBtn}>Add to Cart</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductPage;
