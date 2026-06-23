import { useState } from "react";

function Testimonials() {

  const [selectedReview, setSelectedReview] = useState(null);

  const reviews = [
    {
      name: "Rahul Sharma",
      rating: "⭐⭐⭐⭐⭐ (4.9)",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      review:
        "Amazing coffee quality. Cappuccino was rich and perfectly balanced. Definitely visiting again."
    },
    {
      name: "Priya Reddy",
      rating: "⭐⭐⭐⭐⭐ (5.0)",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      review:
        "Loved the ambience and desserts. Staff was friendly and service was very quick."
    },
    {
      name: "Arjun Kumar",
      rating: "⭐⭐⭐⭐⭐ (4.8)",
      image: "https://randomuser.me/api/portraits/men/67.jpg",
      review:
        "Premium experience. Coffee, pizza and brownie were all excellent."
    }
  ];

  return (
    <>
      <section className="testimonial-section">

        <h2>What Our Customers Say</h2>

        <div className="testimonial-grid">

          {reviews.map((item, index) => (
            <div
              key={index}
              className="testimonial-card"
              onClick={() => setSelectedReview(item)}
            >

              <img
                src={item.image}
                alt={item.name}
                className="review-avatar"
              />

              <h3>{item.rating}</h3>

              <h4>{item.name}</h4>

              <p>Click To Read Review</p>

            </div>
          ))}

        </div>

      </section>

      {selectedReview && (
        <div
          className="review-modal"
          onClick={() => setSelectedReview(null)}
        >

          <div
            className="review-content"
            onClick={(e) => e.stopPropagation()}
          >

            <img
              src={selectedReview.image}
              alt={selectedReview.name}
              className="review-avatar-large"
            />

            <h2>{selectedReview.name}</h2>

            <h3>{selectedReview.rating}</h3>

            <p>{selectedReview.review}</p>

            <button
              className="close-review-btn"
              onClick={() => setSelectedReview(null)}
            >
              Close
            </button>

          </div>

        </div>
      )}
    </>
  );
}

export default Testimonials;