export const DESTINATIONS_API_URL = 'https://destinations-backend.onrender.com/api/destinations?populate=*';

export const SINGLE_DESTINATION_API_URL = (documentId) => {
return `https://destinations-backend.onrender.com/api/destinations/${documentId}?populate=*`;
};