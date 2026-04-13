import React from 'react';
import { Link } from 'react-router-dom';
import StarRatings from 'react-star-ratings';
import { MapPinIcon, ClockIcon } from '@heroicons/react/24/outline';

/**
 * Service Card Component
 */
const ServiceCard = ({ service }) => {
  const defaultImage = 'https://via.placeholder.com/300x200?text=Service';

  return (
    <Link to={`/service/${service._id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden cursor-pointer h-full">
        {/* Image */}
        <div className="h-48 bg-gray-200 overflow-hidden">
          <img 
            src={service.image || defaultImage} 
            alt={service.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Category Badge */}
          <span className="inline-block bg-primary-100 text-primary-800 text-xs font-semibold px-2 py-1 rounded mb-2">
            {service.category}
          </span>

          {/* Service Name */}
          <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">
            {service.name}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {service.description}
          </p>

          {/* Provider Info */}
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                {service.provider?.firstName} {service.provider?.lastName}
              </p>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            {service.rating > 0 ? (
              <>
                <StarRatings 
                  rating={service.rating} 
                  starDimension="16px"
                  starSpacing="2px"
                  starRatedColor="#f59e0b"
                />
                <span className="text-sm text-gray-600">
                  ({service.totalReviews})
                </span>
              </>
            ) : (
              <span className="text-sm text-gray-600">No ratings yet</span>
            )}
          </div>

          {/* Duration & Location */}
          <div className="flex gap-2 text-sm text-gray-600 mb-4">
            <div className="flex items-center gap-1">
              <ClockIcon className="w-4 h-4" />
              <span>{service.duration} min</span>
            </div>
          </div>

          {/* Price */}
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-600">Starting from</p>
              <p className="text-2xl font-bold text-primary-600">
                ₹{service.dynamicPrice}
              </p>
            </div>
            <button className="bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition text-sm font-medium">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;
