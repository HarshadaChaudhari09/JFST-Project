/**
 * Location Service
 * Handles location-based operations and Google Maps integration
 */

const axios = require('axios');

/**
 * Get Distance between Two Locations
 */
const getDistance = async (startLat, startLng, endLat, endLng) => {
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/distancematrix/json`,
      {
        params: {
          origins: `${startLat},${startLng}`,
          destinations: `${endLat},${endLng}`,
          key: process.env.GOOGLE_MAPS_API_KEY
        }
      }
    );

    if (response.data.rows[0].elements[0].status === 'OK') {
      return {
        distance: response.data.rows[0].elements[0].distance.value, // in meters
        duration: response.data.rows[0].elements[0].duration.value // in seconds
      };
    }

    return null;
  } catch (error) {
    console.error('Error getting distance:', error);
    return null;
  }
};

/**
 * Geocode Address
 */
const geocodeAddress = async (address) => {
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json`,
      {
        params: {
          address,
          key: process.env.GOOGLE_MAPS_API_KEY
        }
      }
    );

    if (response.data.results.length > 0) {
      const location = response.data.results[0].geometry.location;
      return {
        latitude: location.lat,
        longitude: location.lng,
        address: response.data.results[0].formatted_address
      };
    }

    return null;
  } catch (error) {
    console.error('Error geocoding address:', error);
    return null;
  }
};

/**
 * Reverse Geocode Coordinates
 */
const reverseGeocode = async (latitude, longitude) => {
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json`,
      {
        params: {
          latlng: `${latitude},${longitude}`,
          key: process.env.GOOGLE_MAPS_API_KEY
        }
      }
    );

    if (response.data.results.length > 0) {
      return response.data.results[0].formatted_address;
    }

    return null;
  } catch (error) {
    console.error('Error reverse geocoding:', error);
    return null;
  }
};

/**
 * Get Nearby Providers
 */
const getNearbyProviders = async (userLat, userLng, radius = 5000) => {
  try {
    // This would be implemented with provider location data
    // Returns providers within specified radius
    return [];
  } catch (error) {
    console.error('Error getting nearby providers:', error);
    return [];
  }
};

module.exports = {
  getDistance,
  geocodeAddress,
  reverseGeocode,
  getNearbyProviders
};
