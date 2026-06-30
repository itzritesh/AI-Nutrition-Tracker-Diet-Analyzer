import axios from "axios";

export const scanBarcode = async (req, res) => {
  try {

    const { barcode } = req.body;

    if (!barcode) {
      return res.status(400).json({
        success: false,
        message: "Barcode is required"
      });
    }

    const response = await axios.get(
      `https://api.spoonacular.com/food/products/upc/${barcode}`,
      {
        params: {
          apiKey: process.env.SPOONACULAR_API_KEY
        }
      }
    );

    const product = response.data;

    res.json({
      success: true,
      product
    });

  } catch (error) {

    console.log(error.response?.data || error.message);

    res.status(500).json({
      success: false,
      message: "Product not found"
    });

  }
};