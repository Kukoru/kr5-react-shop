import React from 'react';
import '../css/ReviewCard.css';

export default function ReviewCard({ review }) {
  return (
    <div className="review-card">
      <p className="review-card__text">{review.text}</p>
      <div className="review-card__author">
        <strong>{review.author}</strong>, {review.date}
      </div>
    </div>
  );
}