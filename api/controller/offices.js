import supabaseAdmin from "../config/supabase.js";

export const getAllOffices = async (req, res) => {
  try {

    const { data, error } = await supabaseAdmin
      .from("offices")
      .select("*");

    if (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(200).json({
      success: true,
      data,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};