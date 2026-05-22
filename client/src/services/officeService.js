/**
 * Office service for API calls
 */

const API_URL = import.meta.env.VITE_API_URL || "/api";

export const officeService = {
  /**
   * Fetch all offices from the backend
   * @returns {Promise<Array>} Array of office objects
   */
  async getAllOffices() {
    try {
      const response = await fetch(`${API_URL}/offices`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || "Failed to fetch offices");
      }

      return data.data || [];
    } catch (error) {
      console.error("Error fetching offices:", error);
      throw error;
    }
  },

  /**
   * Find nearby offices (future implementation with server-side support)
   * @param {number} latitude - User latitude
   * @param {number} longitude - User longitude
   * @param {number} radiusKm - Search radius in kilometers
   * @returns {Promise<Array>} Array of nearby offices
   */
  async getNearbyOffices(latitude, longitude, radiusKm = 50) {
    try {
      const response = await fetch(
        `${API_URL}/offices/nearby?lat=${latitude}&lon=${longitude}&radius=${radiusKm}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error("Error fetching nearby offices:", error);
      // Fallback to client-side filtering
      return [];
    }
  },

  /**
   * Get office by ID
   * @param {string} officeId - Office ID
   * @returns {Promise<Object>} Office object
   */
  async getOfficeById(officeId) {
    try {
      const response = await fetch(`${API_URL}/offices/${officeId}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data || null;
    } catch (error) {
      console.error("Error fetching office:", error);
      throw error;
    }
  },
};
